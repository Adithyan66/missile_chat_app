



// // import { Navigate } from "react-router-dom";
// // import { useSelector } from "react-redux";


// // const UserProtected = ({ children }) => {

// //     const isAdmin = useSelector(state => state.user.user?.isAdmin === true)
// //     const isAuthenticated = useSelector(state => state.user.isAuthenticated);

// //     if (isAdmin) {
// //         return <Navigate to="/admin" />
// //     }
// //     if(!isAuthenticated){
// //         return <Navigate to="/login"/>
// //     }
    

// //     return children;
// // }

// // export default UserProtected;




// import { Navigate } from "react-router-dom";
// import { useSelector } from "react-redux";

// const UserProtected = ({ children }) => {
//     const user = useSelector(state => state.auth?.user);
//     const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
    
//     // Check if user is not authenticated
//     if (!isAuthenticated) {
//         return <Navigate to="/login" replace />;
//     }
    
//     // Check if user has admin or manager role
//     const userRoles = user?.roles || [];
//     const isAdminOrManager = userRoles.includes('admin') || userRoles.includes('manager');
    
//     if (isAdminOrManager) {
//         return <Navigate to="/admin" replace />;
//     }
    
//     // User is authenticated and has regular user role
//     return children;
// };

// export default UserProtected;



















import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const UserProtected = ({ children }) => {
    const { user, roles, isAuthenticated } = useSelector(state => state.auth);
    
    // Check if user is not authenticated
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    
    // Check if user has admin or manager role
    const userRoles = roles || [];
    const isAdminOrManager = userRoles.includes('admin') || userRoles.includes('manager');
    
    if (isAdminOrManager) {
        return <Navigate to="/admin" replace />;
    }
    
    // User is authenticated and has regular user role
    return children;
};

export default UserProtected;
