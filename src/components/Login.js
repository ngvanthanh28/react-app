import React, { useState } from 'react'
import {TextField, Button, Box, Card, CardContent, Typography} from "@mui/material"
import { useNavigate } from 'react-router-dom';
 const Login = () => {
    const [name, setName]=useState("");
    const [password, setPassword]=useState("");
    const navigate = useNavigate();

    const handleSubmit = (e)=>{
      e.preventDefault();
      if(name==="user@gmail.com" && password==="password123") {
        localStorage.setItem(name, JSON.stringify(name));
        navigate('/home');
      }else{
        alert("Email hoặc mật khẩu không đúng");
      }
    }
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f5f5f5"
    >
      <Card sx={{ width: 400, p: 2, boxShadow: 3, borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h5" align="center" gutterBottom>
            Login
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              margin="normal"
              label="User Name"
              variant="outlined"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Password"
              type="password"
              variant="outlined"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button
              fullWidth
              type="submit"
              variant="contained"
              sx={{ mt: 2 }}
            >
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Login;