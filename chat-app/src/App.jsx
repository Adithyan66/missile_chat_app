import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectIsAuthenticated, selectAuthLoading, initializeAuthThunk } from './store/authSlice';
import Login from './components/Login';
import HomePage from './pages/HomePage';
import { Route, Routes } from 'react-router-dom';
import UserProtected from './components/proctectedRoutes/UserProtected';
import { GoogleOAuthProvider } from '@react-oauth/google';

const AppContent = () => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const loading = useSelector(selectAuthLoading);

  useEffect(() => {
    dispatch(initializeAuthThunk());
  }, [dispatch]);

  if (loading) {
    return (
      // <div className="app-loading">
      //   <div className="loading-spinner"></div>
      <p>Loading...</p>
      // </div>
    );
  }

  // return isAuthenticated ? <ChatLayout /> : <Login />;

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<UserProtected><HomePage /></UserProtected>} />


      <Route path="/" element={<Login />} />
    </Routes>
  )
};

function App() {
  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <AppContent />

    </GoogleOAuthProvider>
  )
}

export default App;
