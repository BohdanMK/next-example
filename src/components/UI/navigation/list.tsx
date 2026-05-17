'use client';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/config/site.config';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from 'next/link';

interface NavigationItemProps {
  label: string;
  href: string;
}

const NavigationItem = ({ label, href }: NavigationItemProps) => {
  const isActive = usePathname() === href;

  return (
    <Link href={href} passHref>
      <Typography
        variant="body1"
        component="div"
        sx={{
          marginBottom: '0px',
          cursor: 'pointer',
          color: isActive ? 'black' : 'inherit',
          fontWeight: isActive ? 600 : 400,
          textDecoration: isActive ? 'underline' : 'none',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            color: 'black',
          }
        }}
      >
        {label}
      </Typography>
    </Link>
  );
};

const NavigationList = () => {

  return (
    <Box sx={{ display: 'flex', flexDirection: 'row', padding: '0px', gap: '16px' }}>
      {siteConfig.navigationItems.map((item) => (
        <NavigationItem key={item.href} label={item.label} href={item.href} />
      ))}
    </Box>
  );
};

export default NavigationList;