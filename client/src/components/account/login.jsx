import{useState} from 'react';
import { Box, TextField, Button, styled, Typography } from '@mui/material';

const Component = styled(Box)`
  width: 400px;
  margin: auto;
  box-shadow: 5px 2px 5px 2px rgb(0 0 0 / 0.6);
  border: 2px solid #0f2635ff;
  border-radius: 10px;
  background-color: #F8F9FA;
  padding: 20px 2px;
`;

const Wrapper = styled(Box)`
  padding: 25px 35px;
  display: flex;
  flex: 1;
  flex-direction: column;
  & > div, & > button, & > p {
    margin-top: 10px;
  }
`;

// --- Styled components for paragraphs ---
const Header = styled('p')({
  backgroundColor: '#2B5A79',
  color: 'white',
  textAlign: 'center',
  padding: '5px',
  borderRadius: '4px',
  fontWeight: 'bold',
  fontSize: '2rem'
});

const SubHeader = styled('p')({
  textAlign: 'center',
  fontWeight: 'bolder',
  color: '#15171aff',
  fontSize: '1.5rem',
  textDecoration: 'underline'
});

// --- Button style constants ---
const loginButtonStyle = {
  mt: 2,
  backgroundColor: '#db7515ff',
  color: 'white',
  '&:hover': { backgroundColor: '#E09244' }
};

const createAccountButtonStyle = {
  mt: 2,
  color: 'white',
  border: '1px solid white',
  '&:hover': { backgroundColor: '#2d78e9ff' }
};

const Login = () => {
    const[account,toggleAccount]=useState('login');
    
    const toggleSignUp=()=>{
        account==='signup'?toggleAccount('login'):
        toggleAccount('signup');
    }
  return (
    <Component>
      <Header>Globe Tales</Header>
      <SubHeader>Welcome back!</SubHeader>
      {
        account==='login'?

       <Wrapper>
        <TextField variant="filled" label="Enter Username" />
        <TextField variant="filled" label="Enter Password" type="password" />

        <Button variant="contained" sx={loginButtonStyle}>
          LogIn
        </Button>

        <Typography style={{ textAlign: 'center' }}>OR</Typography>

        <Button variant="contained" onClick={
            ()=>toggleSignUp()
        }sx={createAccountButtonStyle}>
          Create An Account
        </Button>
      </Wrapper> 
      :
            <Wrapper>
             <TextField variant="filled" label="Enter Name" />
                <TextField variant="filled" label="Enter Username" type="password" />
            <TextField variant="filled" label="Enter Password" type="password" />

            <Button variant="contained" sx={createAccountButtonStyle}>
             SignUp
            </Button>

            <Typography style={{ textAlign: 'center' }}>OR</Typography>

            <Button onClick={
            ()=>toggleSignUp()}
             sx={loginButtonStyle}>
            Already have an account
        </Button>
        </Wrapper>
}

    </Component>
  );
};

export default Login;
