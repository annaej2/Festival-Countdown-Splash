import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import { api, type SignupInput } from "@shared/routes";
import { useCreateSignup } from "@/hooks/use-signups";

export function SignupForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const createSignup = useCreateSignup();
  
  const form = useForm<SignupInput>({
    resolver: zodResolver(api.signups.create.input),
    defaultValues: { email: "" },
  });

  const onSubmit = (data: SignupInput) => {
    createSignup.mutate(data, {
      onSuccess: () => {
        setIsSuccess(true);
        form.reset();
        
        // Fire celebration confetti
        const duration = 3000;
        const end = Date.now() + duration;

        const frame = () => {
          confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff0080', '#ff8c00', '#ffee00', '#00e5ff', '#0084ff']
          });
          confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#ff0080', '#ff8c00', '#ffee00', '#00e5ff', '#0084ff']
          });

          if (Date.now() < end) {
            requestAnimationFrame(frame);
          }
        };
        frame();
      },
      onError: (error) => {
        form.setError("email", { message: error.message });
      }
    });
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <div className="relative flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <input
                  {...form.register("email")}
                  type="email"
                  placeholder="Enter your email address"
                  disabled={createSignup.isPending}
                  className={`
                    w-full h-14 px-6 rounded-xl font-medium text-lg
                    neo-shadow-sm focus:outline-none focus:ring-4 focus:ring-primary/20
                    transition-all placeholder:text-muted-foreground bg-white
                    disabled:opacity-70 disabled:cursor-not-allowed
                    ${form.formState.errors.email ? 'border-destructive ring-destructive/20' : ''}
                  `}
                />
              </div>
              <button
                type="submit"
                disabled={createSignup.isPending}
                className="
                  h-14 px-8 rounded-xl font-display font-black text-lg uppercase tracking-wider
                  bg-primary text-primary-foreground neo-shadow-interactive
                  flex items-center justify-center gap-2 flex-shrink-0
                  disabled:opacity-70 disabled:cursor-not-allowed
                "
              >
                {createSignup.isPending ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <>
                    <span>Notify Me</span>
                    <Send className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
            
            <AnimatePresence>
              {form.formState.errors.email && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-destructive font-bold bg-white/80 w-fit px-4 py-1 rounded-full neo-shadow-sm self-start text-sm"
                >
                  {form.formState.errors.email.message}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white neo-shadow rounded-2xl p-8 text-center flex flex-col items-center gap-4"
          >
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center neo-shadow-sm mb-2">
              <CheckCircle2 className="w-10 h-10 text-foreground" />
            </div>
            <h3 className="font-display font-black text-3xl text-foreground">You're on the list!</h3>
            <p className="text-lg text-muted-foreground font-medium">
              Keep an eye on your inbox. We'll send you updates as soon as the lineup drops.
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className="mt-4 font-bold text-primary hover:underline underline-offset-4 decoration-2"
            >
              Sign up another email
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
