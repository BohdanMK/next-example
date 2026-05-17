'use client';
import { useState } from "react";
import { Box, Button, Typography, Fade, Backdrop, IconButton  } from "@mui/material";
import Modal from "@mui/material/Modal";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
};

interface CustomWrapperModalProps {
    children: React.ReactNode;
    title: string;
    buttonLabel: string;
    buttonVariant?: "contained" | "outlined" | "text";
}

const CustomWrapperModal = ({ children, title, buttonLabel, buttonVariant = "contained" }: CustomWrapperModalProps) => {
    const [open, setOpen] = useState(false);

    const handleToggler = () => {
        setOpen((prev) => !prev);
    };

    return (
        <>
            <Button variant={buttonVariant} onClick={handleToggler}>
                {buttonLabel}
            </Button>
            <Modal
                open={open}
                onClose={handleToggler}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                closeAfterTransition
                slots={{ backdrop: Backdrop }}
                slotProps={{ backdrop: { timeout: 400 } }}
            >
                <Fade in={open} timeout={400}>
                    <Box sx={style}>

                        <Box sx={{position: 'relative', display: 'flex', justifyContent: 'space-between'}}>
                            <Typography id="modal-modal-title" variant="h6" component="h2" sx={{ marginBottom: 2 }}>
                            {title}
                            </Typography>
                            <IconButton
                                onClick={handleToggler}
                                size="small"
                                sx={{ position: 'absolute', right: 0, top: '-20px', '&:hover': { bgcolor: 'transparent' } }}

                            >X</IconButton>
                        </Box>

                        {children}
                    </Box>
                </Fade>
            </Modal>
        </>
    );
}

export default CustomWrapperModal;
