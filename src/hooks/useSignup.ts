import { useState } from "react";
import { AxiosError } from "axios";
import { toast } from "sonner";
import { registerUser, type SignupCredentials } from "@/lib/api/auth.api";
import { useToken } from "./useToken";

export const useSignup = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { setToken } = useToken();

  const signup = async (credentials: SignupCredentials) => {
    setIsLoading(true);
    try {
      const response = await registerUser(credentials);

      if (response.success) {
        setToken(response.data.token);

        toast.success(response.message || "Registration successful!");

        window.location.href = "/";

        return { success: true, data: response.data };
      }
    } catch (error: unknown) {
      // Fix: Ensure the AxiosError type casting correctly reflects the response structure.
      // The generic parameter of AxiosError defines the type of `error.response.data`.
      const axiosError = error as AxiosError<{
        message?: string;
        errors?: Record<string, string[]>;
      }>;

      const errorMessage =
        axiosError.response?.data?.message ||
        "Registration failed. Please try again.";

      const fieldErrors = axiosError.response?.data?.errors;
      
      // If there are no field-specific errors, show a general toast
      if (!fieldErrors) {
        toast.error(errorMessage);
      } else {
        // Show a general error message but don't toast every field
        toast.error("Please correct the errors in the form.");
      }

      console.error("Signup error:", error);

      return { 
        success: false, 
        error: errorMessage,
        fieldErrors: fieldErrors 
      };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    signup,
    isLoading,
  };
};
