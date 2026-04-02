import logo from "../assets/logo.jpeg";

function UsersManagement() {
  return (
    <div style={{
      padding: "30px",
      minHeight: "100vh",
      background: `linear-gradient(rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.3)), url(${logo})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      filter: 'brightness(1.0)',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <h2>User Management Page</h2>
    </div>
  );
}

export default UsersManagement;