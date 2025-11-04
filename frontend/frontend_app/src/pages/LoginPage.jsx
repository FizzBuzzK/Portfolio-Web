import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { getUsername, signin } from "@/services/apiBlog";
import { toast } from "react-toastify";
import SmallSpinner from "@/ui_components/SmallSpinner";
import InputError from "@/ui_components/InputError";
import SmallSpinnerText from "@/ui_components/SmallSpinnerText";


/**
 * 
 * @param {*} param0 
 * @returns 
 */
const LoginPage = ({setIsAuthenticated, setUsername}) => {

  const { register, handleSubmit, formState } = useForm();
  const { errors } = formState;
  const location = useLocation()
  const navigate = useNavigate()

  //================================================
  const mutation = useMutation({
    mutationFn: (data) => signin(data),
    
    // This is response is response.data object from signin() in apiBlog.js
    onSuccess: (response) => {
        localStorage.setItem("access", response.access)
        localStorage.setItem("refresh", response.refresh)
        
        // Knowing when a user is authenticated or not
        setIsAuthenticated(true)
        
        // Getting the logged-in user username
        getUsername().then(res => setUsername(res.username))
        
        toast.success("You have successfully signed up!!");

        const from = location?.state?.from?.pathname || "/"
        navigate(from, {replace:true})
    },

    onError: (err) => {
      toast.error(err.message);
    },
  });

  //================================================
  function onSubmit(data) 
  {
    console.log(data);
    mutation.mutate(data);
  }

  //================================================
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="md:px-16 px-8 py-6 flex flex-col mx-auto my-9 
    items-center gap-4 w-fit rounded-lg bg-[#FFFFFF] shadow-xl"
    >

      {/* 1) Login text */}
      <div className="flex flex-col gap-2 justify-center items-center mb-2">
        <h3 className="font-semibold text-2xl">Log in</h3>
        <p>Welcome back to FizzBuzzK Lab! Log in to continue!</p>
      </div>

      {/* 2) Username field */}
      <div>
        <Label htmlFor="username">Username</Label>

        <Input
          type="text"
          id="username"
          disabled={mutation.isPending}
          placeholder="Enter username"
          {...register("username", { required: "Username is required" })}

          className="border-2 border-[#081E3F] focus:outline-0 h-[40px] w-[300px]"
        />

        {errors?.username?.message && 
          (<InputError error={errors.username.message} />)
        }
      </div>

      {/* 3) Password field */}
      <div>
        <Label htmlFor="password">Password</Label>

        <Input
          type="password"
          id="password"
          disabled={mutation.isPending}
          placeholder="Enter password"

          // This is just a light validation
          {...register("password", { required: "Password is required" })}
          className="border-2 border-[#081E3F] focus:outline-0 h-[40px]  w-[300px]"
        />

        {errors?.password?.message && 
          (<InputError error={errors.password.message} />)
        }
      </div>

      {/* 4) Spinner button, Signup text */}
      {/* Loading spinner in the button */}
      {/* Whenever users are trying to log in, prevent users from being able to click on this button using disabled */}
      <div className="w-full flex items-center justify-center flex-col my-4">
        <button disabled={mutation.isPending} className="bg-[#081E3F] text-white w-full py-3 px-2 rounded-md flex items-center justify-center gap-2">
          {mutation.isPending ? 
          (
            <>
              {" "}
              <SmallSpinner />{" "}
              <SmallSpinnerText text="Logging in..." />
            </>
          ) : 
          (
            <SmallSpinnerText text="Log in" />
          )}
        </button>
      </div>
    </form>
  );
};

export default LoginPage;




