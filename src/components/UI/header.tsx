"use client"


import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import Link from 'next/link';
import NavigationList from '@/components/UI/navigation/list';
import RegisterModal from '@/components/modal/register.modal';
import LoginModal from '@/components/modal/login.modal';
import { signOutUser } from '@/actions/sign-out';
import { useAushStore } from '@/store/auth';
import { tr } from 'zod/v4/locales';

const PrivateHeader = () => {
  const { isAuthenticated, session, status, setAuthState } = useAushStore()

  console.log("Auth status in header:", status, session)
  const handleSignOut = async () => {
    try {
      await signOutUser()
      setAuthState("unauthenticated", null)
    } catch (error) {
      console.error("Error signing out:", error)
    }
  }

  return (
    <Box >
      <AppBar position="static" color="default">
        <Toolbar sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px' }}>
          <Link href="/" passHref className="flex gap-1 items-center" >
                  <Image
                      src="/logo.png"
                      alt="Logo"
                      width={40}
                      height={40}
                      style={{ marginRight: '6px' }}
                      priority
                  />
                  <Typography
                      variant="h6"
                      component="div"
                      sx={{
                      color: 'inherit',
                      }}
                  >
                      Recipe App
                  </Typography>
          </Link>
          <NavigationList />
          <Box sx={{ display: 'flex', gap: 2 }}>
            { status === "loading" && (
              <Typography variant="body1">Завантаження...</Typography>
            ) }

            { isAuthenticated && status !== "loading" && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Typography variant="body1" sx={{ marginRight: 2 }}>
                  {session?.user?.email}
                </Typography>

                <Button
                    variant="outlined"
                    color="primary"
                    onClick={() => {
                      handleSignOut()
                    }}
                  >
                      Вийти
                </Button>
              </Box>
            )}
            { !isAuthenticated && status !== "loading" && (
              <>
                <LoginModal />
                <RegisterModal />
              </>
            ) }

          </Box>
          </Toolbar>
      </AppBar>
    </Box>
  );
}



export default PrivateHeader;