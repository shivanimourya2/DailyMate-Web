import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import BrandMark from '../components/BrandMark';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { useAuth } from '../context/useAuth';
import { extractApiErrorMessage } from '../services/authService';
import {
  validateConfirmPassword,
  validateEmail,
  validateName,
  validatePassword,
} from '../utils/validation';
import './AuthPages.css';

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const errors = {
      name: validateName(name),
      email: validateEmail(email),
      password: validatePassword(password, { enforceStrength: true }),
      confirmPassword: validateConfirmPassword(password, confirmPassword),
    };
    setFieldErrors(errors);
    return (
      !errors.name &&
      !errors.email &&
      !errors.password &&
      !errors.confirmPassword
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setServerError('');
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await register({ name, email, password });
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setServerError(
        extractApiErrorMessage(
          error,
          'Unable to create your account. Please try again.'
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="dm-auth">
      <div className="dm-auth__topbar">
        <BrandMark to="/" />
        <Link to="/" className="dm-auth__back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Home
        </Link>
      </div>

      <main className="dm-auth__container">
        <Card className="dm-auth__card" padding="lg">
          <div className="dm-auth__header">
            <h1 className="dm-auth__title">Create your account</h1>
            <p className="dm-auth__subtitle">
              Get started with DailyMate to organize your tasks and reminders.
            </p>
          </div>

          {serverError && (
            <div className="dm-auth__alert" role="alert">
              <AlertCircle
                size={17}
                className="dm-auth__alert-icon"
                aria-hidden="true"
              />
              <span>{serverError}</span>
            </div>
          )}

          <form className="dm-auth__form" onSubmit={handleSubmit} noValidate>
            <Input
              label="Full Name"
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Shivani Sharma"
              icon={User}
              value={name}
              disabled={isSubmitting}
              error={fieldErrors.name}
              onChange={(e) => {
                setName(e.target.value);
                if (fieldErrors.name) {
                  setFieldErrors((prev) => ({ ...prev, name: '' }));
                }
              }}
            />

            <Input
              label="Email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              icon={Mail}
              value={email}
              disabled={isSubmitting}
              error={fieldErrors.email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) {
                  setFieldErrors((prev) => ({ ...prev, email: '' }));
                }
              }}
            />

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              autoComplete="new-password"
              placeholder="At least 6 characters"
              icon={Lock}
              value={password}
              disabled={isSubmitting}
              error={fieldErrors.password}
              helperText="Use 6 to 72 characters."
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) {
                  setFieldErrors((prev) => ({ ...prev, password: '' }));
                }
              }}
              rightElement={
                <button
                  type="button"
                  className="dm-auth__eye-btn"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                  disabled={isSubmitting}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              }
            />

            <Input
              label="Confirm Password"
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="Re-enter your password"
              icon={Lock}
              value={confirmPassword}
              disabled={isSubmitting}
              error={fieldErrors.confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (fieldErrors.confirmPassword) {
                  setFieldErrors((prev) => ({ ...prev, confirmPassword: '' }));
                }
              }}
              rightElement={
                <button
                  type="button"
                  className="dm-auth__eye-btn"
                  aria-label={
                    showConfirmPassword
                      ? 'Hide confirm password'
                      : 'Show confirm password'
                  }
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  disabled={isSubmitting}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              }
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={isSubmitting}
              className="dm-auth__submit"
            >
              {isSubmitting ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>

          <div className="dm-auth__footer">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="dm-auth__link">
                Log in
              </Link>
            </p>
          </div>
        </Card>
      </main>
    </div>
  );
}

export default RegisterPage;
