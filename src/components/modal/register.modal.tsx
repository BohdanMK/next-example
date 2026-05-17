import CustomWrapperModal from "@/components/modal/customWrapper.modal";
import RegistarionForm from "@/forms/registration";

const RegisterModal = () => {
    return (
        <CustomWrapperModal title="Register" buttonLabel="Регистрация">
            <RegistarionForm />
        </CustomWrapperModal>
    );
};

export default RegisterModal;
