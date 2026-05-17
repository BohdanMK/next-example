import CustomWrapperModal from "@/components/modal/customWrapper.modal";
import LoginForm from "@/forms/login";

const LoginModal = () => {
    return (
        <CustomWrapperModal title="Войти" buttonLabel="Войти" buttonVariant="outlined">
            <LoginForm />
        </CustomWrapperModal>
    );
};

export default LoginModal;
