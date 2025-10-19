


import React, { useState } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { googleOAuthLoginThunk } from '../../store/authSlice';

const AuthOButton = ({ isSubmitting, process = 'login' }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [error, setError] = useState(null);

    const googleLogin = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            setIsGoogleLoading(true);
            setError(null);

            try {
                console.log("✅ Google token response:", tokenResponse);
                console.log("🚀 Starting authentication with Rocket.Chat...");

                const result = await dispatch(googleOAuthLoginThunk(tokenResponse.access_token));
                
                console.log("📦 Dispatch result:", result);

                if (googleOAuthLoginThunk.fulfilled.match(result)) {
                    console.log("✅ Authentication successful!", result.payload);
                    // Check if user has admin role
                    const roles = result.payload.roles || [];
                    const isAdmin = roles.includes('admin');
                    const isManager = roles.includes('manager');

                    if (isAdmin || isManager) {
                        navigate('/admin');
                    } else {
                        navigate('/home');
                    }
                } else {
                    // Handle rejection
                    const errorMessage = result.payload || 'Google authentication failed';
                    setError(errorMessage);
                    console.error('❌ Google OAuth login failed:', errorMessage);
                    console.error('❌ Full error details:', result);
                }
            } catch (error) {
                console.error('❌ Google OAuth error:', error);
                console.error('❌ Error details:', {
                    message: error.message,
                    stack: error.stack,
                    error
                });
                setError('Google authentication failed. Please try again.');
            } finally {
                setIsGoogleLoading(false);
            }
        },
        onError: (error) => {
            console.error('❌ Google OAuth popup error:', error);
            setError('Google authentication failed. Please try again.');
            setIsGoogleLoading(false);
        },
    });



    return (
        <>
            {/* Error Message */}
            {error && (
                <div className="p-3 bg-red-500 bg-opacity-10 border border-red-500 text-red-400 rounded-lg text-sm mb-3">
                    {error}
                </div>
            )}

            {/* Google login */}
            <button
                onClick={() => googleLogin()}
                className="w-full border border-gray-700 rounded-lg py-3 text-white font-medium hover:bg-gray-950 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                disabled={isSubmitting || isGoogleLoading}
            >
                {isGoogleLoading ? (
                    <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Authenticating...</span>
                    </>
                ) : (
                    <>
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        <span>Continue with Google</span>
                    </>
                )}
            </button>
        </>
    )
}


export default AuthOButton;
