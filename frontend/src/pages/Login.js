import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Card,
  CardContent,
  Container,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import { login } from "../services/authService";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { loginUser } = useContext(AuthContext);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("OWNER");

  const handleLogin = async () => {
    try {
      const data = await login(username, password);

      loginUser({ ...data, role: selectedRole });

      if (selectedRole === "OWNER") {
        navigate("/owner");
      } else if (selectedRole === "MANAGER") {
        navigate("/manager-dashboard");
      } else {
        navigate("/staff");
      }
    } catch (err) {
      alert("Invalid Username or Password");
    }
  };

  return (
    <Container
      maxWidth={false}
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 35%, #f8fafc 100%)",
        px: 2,
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 460,
          borderRadius: 4,
          boxShadow: "0 24px 55px rgba(15, 23, 42, 0.12)",
          border: "1px solid rgba(148, 163, 184, 0.2)",
          overflow: "hidden",
        }}
      >
        <CardContent sx={{ p: 4, pb: 3 }}>
          <Typography
            variant="h4"
            align="center"
            gutterBottom
            sx={{
              fontWeight: 800,
              letterSpacing: "-0.04em",
              color: "#0f172a",
              mb: 1,
            }}
          >
            Bike Service
          </Typography>

          <Typography
            variant="body2"
            align="center"
            sx={{
              color: "#475569",
              mb: 3,
              fontWeight: 500,
            }}
          >
            Management Portal
          </Typography>

          <TextField
            select
            label="User Type"
            fullWidth
            margin="normal"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "#f8fafc",
              },
            }}
          >
            <MenuItem value="OWNER">Owner</MenuItem>
            <MenuItem value="MANAGER">Manager</MenuItem>
            <MenuItem value="STAFF">Staff</MenuItem>
          </TextField>

          <TextField
            label="Username"
            fullWidth
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "#f8fafc",
              },
            }}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "#f8fafc",
              },
            }}
          />

          <Button
            variant="contained"
            fullWidth
            onClick={handleLogin}
            sx={{
              mt: 3,
              py: 1.5,
              borderRadius: 2,
              fontWeight: 700,
              textTransform: "none",
              fontSize: "1rem",
              background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
              boxShadow: "0 12px 24px rgba(37, 99, 235, 0.28)",
              "&:hover": {
                background: "linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%)",
              },
            }}
          >
            Login
          </Button>
        </CardContent>
      </Card>
    </Container>
  );
}
