import { useState } from 'react';
import { AlertCircle, ArrowLeft, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import BrandMark from '../components/BrandMark';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { useAuth } from '../context/useAuth';
import { extractApiErrorMessage } from '../services/authService';
import { validateEmail, validatePassword } from '../utils/validation';
import './AuthPages.css';

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const errors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };
    setFieldErrors(errors);
    return !errors.email && !errors.password;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setServerError('');
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await login({ email, password });
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setServerError(
        extractApiErrorMessage(error, 'Unable to log in. Please try again.')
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
            <h1 className="dm-auth__title">Welcome back</h1>
            <p className="dm-auth__subtitle">
              Log in to your DailyMate account to continue.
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
              autoComplete="current-password"
              placeholder="Enter your password"
              icon={Lock}
              value={password}
              disabled={isSubmitting}
              error={fieldErrors.password}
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

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={isSubmitting}
              className="dm-auth__submit"
            >
              {isSubmitting ? 'Logging in...' : 'Log In'}
            </Button>
          </form>

          <div className="dm-auth__footer">
            <p>
              Don&apos;t have an account?{' '}
              <Link to="/register" className="dm-auth__link">
                Create an account
              </Link>
            </p>
          </div>
        </Card>
      </main>
    </div>
  );
}

export default LoginPage;
