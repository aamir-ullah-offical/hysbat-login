import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { User, Lock, Eye, EyeOff, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import Logo from "@/components/Logo";
import DashboardCard from "@/components/DashboardCard";
import ChartVisualization from "@/components/ChartVisualization";

const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, { message: "Username is required" })
    .max(100, { message: "Username must be less than 100 characters" }),
  password: z
    .string()
    .min(1, { message: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters" })
    .max(100, { message: "Password must be less than 100 characters" }),
});

type LoginFormData = z.infer<typeof loginSchema>;

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormData) => {
    console.log("Login data:", data);
    toast.success("Login successful!");
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Section - Login Form */}
      <section className="flex flex-col justify-center items-center flex-1 min-w-[480px] p-8 relative">
        <div className="absolute top-8 left-8">
          <Logo />
        </div>
        
        <div className="w-full max-w-[360px]">
          <div className="mb-20">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold leading-[44px] tracking-[-0.02em] text-text-primary mb-3">
                Log In
              </h1>
              <p className="text-lg font-medium leading-6 text-text-secondary">
                Login to get back to your Hysabat account.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Username Field */}
              <div className="space-y-1.5">
                <div className="flex items-start gap-0.5">
                  <Label htmlFor="username" className="text-base font-bold leading-5 text-text-label">
                    Username
                  </Label>
                  <span className="text-destructive font-inter font-bold text-sm">*</span>
                </div>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-input-icon" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter username"
                    className="h-11 pl-11 pr-3.5 bg-white border border-border shadow-[0px_1px_2px_rgba(10,13,18,0.05)] rounded-lg text-base font-medium text-text-secondary placeholder:text-input-icon"
                    {...register("username")}
                  />
                </div>
                {errors.username && (
                  <p className="text-sm text-destructive font-bold">{errors.username.message}</p>
                )}
              </div>

              {/* Password Field */}
              <div className="space-y-1.5">
                <div className="flex items-start gap-0.5">
                  <Label htmlFor="password" className="text-base font-bold leading-5 text-text-label">
                    Password
                  </Label>
                  <span className="text-destructive font-inter font-bold text-sm">*</span>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-input-icon" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    className="h-11 pl-11 pr-11 bg-white border border-border shadow-[0px_1px_2px_rgba(10,13,18,0.05)] rounded-lg text-base font-medium text-text-secondary placeholder:text-input-icon"
                    {...register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4 text-input-icon" />
                    ) : (
                      <Eye className="w-4 h-4 text-input-icon" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-destructive font-bold">{errors.password.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full h-11 bg-primary hover:bg-primary/90 text-white font-inter font-semibold text-base rounded-lg shadow-[0px_1px_2px_rgba(10,13,18,0.05),inset_0px_0px_0px_1px_rgba(10,13,18,0.18),inset_0px_-2px_0px_rgba(10,13,18,0.05)]"
              >
                Login
              </Button>
            </form>

            {/* Sign Up Link */}
            <div className="flex justify-center items-center gap-1 mt-5">
              <span className="text-sm font-semibold leading-5 text-text-secondary">
                Don't have account?
              </span>
              <button className="text-sm font-semibold leading-5 text-primary hover:text-primary/80">
                Sign Up
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center text-sm font-semibold leading-5 text-text-secondary">
          <span>© Hysabat Solutions 2025</span>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span>sales@hysabat.com</span>
          </div>
        </div>
      </section>

      {/* Right Section - Hero */}
      <section 
        className="hidden lg:flex flex-col justify-center items-center flex-1 p-4 pr-0"
      >
        <div 
          className="w-full h-full rounded-[20px] p-8 flex flex-col justify-end items-center gap-20 relative overflow-hidden"
          style={{
            background: 'linear-gradient(90deg, #0096FF 0%, #005A99 100%)',
          }}
        >
          {/* Decorative glassmorphism elements */}
          <div 
            className="absolute top-[14px] right-[52px] w-[67px] h-[67px] rounded-sm"
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              backdropFilter: 'blur(11px)',
              zIndex: 1,
            }}
          />
          <div 
            className="absolute top-[12px] right-[-64px] w-[30px] h-[30px] rounded-sm"
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              backdropFilter: 'blur(11px)',
            }}
          />
          <div 
            className="absolute bottom-[320px] left-[40px] w-[75px] h-[75px] rounded-sm"
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              backdropFilter: 'blur(11px)',
              zIndex: 1,
            }}
          />

          {/* Dashboard Visualization */}
          <div 
            className="w-full max-w-[434px] rounded-[37px] p-6 relative"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            <div className="bg-white rounded-2xl p-5 relative">
              <ChartVisualization />
              
              {/* Floating cards */}
              <div className="absolute top-0 left-0">
                <DashboardCard
                  title="Sales"
                  value="৳ 288k"
                  change="20%"
                  changeText="vs last month"
                  showChart={true}
                />
              </div>
              
              <div className="absolute bottom-0 right-0">
                <DashboardCard
                  title=""
                  value="৳ 58,144.00"
                  change="৳ 2,264.00 (+14%)"
                  changeText=""
                />
              </div>
            </div>
          </div>

          {/* Marketing Content */}
          <div className="text-center max-w-[640px]">
            <h2 className="text-[28px] font-bold leading-[42px] text-white mb-2">
              Transforming the Future of Resource Planning
            </h2>
            <p className="text-xl font-normal leading-[30px] text-white">
              Empowering businesses with smarter resource management and real-time insights. 
              HYSABAT ERP helps you optimize every resource, minimize waste, and drive operational 
              efficiency. Gain full visibility into projects, anticipate resource needs, and respond 
              swiftly to market changes.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Login;
