import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

// Professional SweetAlert2 configuration matching our theme
const swalConfig = {
  confirmButtonColor: '#0EA5E9', // Primary color (Sky Blue)
  cancelButtonColor: '#0284C7', // Darker Blue instead of Grey/Red
  customClass: {
    popup: 'rounded-xl',
    confirmButton: 'rounded-lg px-4 py-2',
    cancelButton: 'rounded-lg px-4 py-2',
  },
};

export const showSuccessAlert = (title: string, text?: string) => {
  toast.success(text ? `${title}: ${text}` : title);
};

export const showErrorAlert = (title: string, text?: string) => {
  toast.error(text ? `${title}: ${text}` : title);
};

export const showConfirmDialog = async (
  title: string,
  text: string,
  confirmButtonText = 'Confirm',
  cancelButtonText = 'Cancel'
): Promise<boolean> => {
  const result = await Swal.fire({
    title,
    text,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText,
    cancelButtonText,
    ...swalConfig,
  });
  return result.isConfirmed;
};

export const showLoadingAlert = (title: string, text?: string) => {
  return Swal.fire({
    title,
    text,
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    },
  });
};

export const closeAlert = () => {
  Swal.close();
};
