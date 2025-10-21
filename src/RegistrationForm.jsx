import { useState, useRef, useEffect } from 'react';
import './RegistrationForm.css';

export const RegistrationForm = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [errors, setErrors] = useState({
        email: '',
        password: '',
        confirmPassword: ''
    });

    const submitButtonRef = useRef(null);
    const [isFormValid, setIsFormValid] = useState(false);

    const validateEmail = (email) => {
        if (!email) return 'Email обязателен для заполнения';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Введите корректный email адрес';
        return '';
    };

    const validatePassword = (password) => {
        if (!password) return 'Пароль обязателен для заполнения';
        if (password.length < 6) return 'Пароль должен содержать минимум 6 символов';
        return '';
    };

    const validateConfirmPassword = (password, confirmPassword) => {
        if (!confirmPassword) return 'Подтвердите пароль';
        if (password !== confirmPassword) return 'Пароли не совпадают';
        return '';
    };

    const validateForm = (data) => {
        const emailError = validateEmail(data.email);
        const passwordError = validatePassword(data.password);
        const confirmPasswordError = validateConfirmPassword(data.password, data.confirmPassword);

        const newErrors = {
            email: emailError,
            password: passwordError,
            confirmPassword: confirmPasswordError
        };

        setErrors(newErrors);

        const isValid = !emailError && !passwordError && !confirmPasswordError;
        setIsFormValid(isValid);

        return isValid;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        const newData = { ...formData, [name]: value };

        setFormData(newData);
        validateForm(newData);
    };

    useEffect(() => {
        if (isFormValid && submitButtonRef.current) {
            submitButtonRef.current.focus();
        }
    }, [isFormValid]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm(formData)) {
            alert('Регистрация успешна!');
        }
    };

    return (
        <div className="registration-container">
            <form className="registration-form" onSubmit={handleSubmit} noValidate>
                <h2>Регистрация</h2>

                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? 'error' : ''}
                        required
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="password">Пароль:</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className={errors.password ? 'error' : ''}
                        required
                    />
                    {errors.password && <span className="error-message">{errors.password}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="confirmPassword">Повторите пароль:</label>
                    <input
                        type="password"
                        id="confirmPassword"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className={errors.confirmPassword ? 'error' : ''}
                        required
                    />
                    {errors.confirmPassword && (
                        <span className="error-message">{errors.confirmPassword}</span>
                    )}
                </div>

                <button
                    type="submit"
                    ref={submitButtonRef}
                    disabled={!isFormValid}
                    className="submit-button"
                >
                    Зарегистрироваться
                </button>
            </form>
        </div>
    );
};