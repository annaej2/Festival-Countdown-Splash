import { useMutation } from "@tanstack/react-query";
import { api, type SignupInput, type SignupResponse, type ValidationError } from "@shared/routes";

export function useCreateSignup() {
  return useMutation<SignupResponse, Error, SignupInput>({
    mutationFn: async (data) => {
      // Validate input before sending using shared schema
      const validated = api.signups.create.input.parse(data);
      
      const res = await fetch(api.signups.create.path, {
        method: api.signups.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const errorData = await res.json() as ValidationError;
          throw new Error(errorData.message || "Invalid input");
        }
        throw new Error("Failed to sign up. Please try again.");
      }

      return api.signups.create.responses[201].parse(await res.json());
    },
  });
}
