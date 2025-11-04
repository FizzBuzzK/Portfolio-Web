import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { registerUser, updateProfile } from "@/services/apiBlog";
import InputError from "@/ui_components/InputError";
import SmallSpinner from "@/ui_components/SmallSpinner";
import SmallSpinnerText from "@/ui_components/SmallSpinnerText";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


/**
 * 
 * @param {*} param0 
 * @returns 
 */
const SignupPage = ({ userInfo, updateForm, toggleModal }) => {

  console.log(userInfo)

  const location = useLocation()
  const navigate = useNavigate()

  // Implementing the Profile Update Functionality
  // To trigger queryKey to refresh whenever users make a change, 
  // so it reflects on the profile page asap.
  const queryClient = useQueryClient();

  // Displaying the Profile Update Modal (defaultValues: userInfo)
  // If userInfo exists, keep the prefilled userInfo values in the form, otherwise, empty the fields
  const { register, handleSubmit, formState, reset, watch } = useForm({defaultValues: userInfo ? userInfo : {}});
  
  // ...register() is from React Hook Form
  const { errors } = formState;

  // To check if the password field and confirm password field are the same
  const password = watch("password");

  //================================================
  // Implementing the Profile Update Functionality
  const updateProfileMutation = useMutation({
    mutationFn: (data) => updateProfile(data),
    
    onSuccess: () => {
      toast.success("Profile updated successfully!")
      toggleModal()
      queryClient.invalidateQueries({queryKey: ["users", userInfo?.username]})
    },

    onError: (err) => {
      toast.error(err.message)
    }
  })

  //================================================
  const mutation = useMutation({
    mutationFn: (data) => registerUser(data),
    onSuccess: () => {
      toast.success("You have successfully created an account!!!");
      
      // To empty the form after submission
      reset();

      const from = location?.state?.from?.pathname || "/"
      navigate(from, {replace:true})
    },

    // The err comes from registerUser() in apiBlog.js
    onError: (err) => {
      toast.error(err.message);
    },
  });

  //================================================
  function onSubmit(data) 
  {
    if(updateForm){

      const formData = new FormData()
      formData.append("username", data.username)
      formData.append("email", data.email)
      formData.append("first_name", data.first_name)
      formData.append("last_name", data.last_name)
      formData.append("bio", data.bio)

      if(data.profile_picture && data.profile_picture[0]){
        if(data.profile_picture[0] != "/"){
          formData.append("profile_picture", data.profile_picture[0])
        }
      }

      updateProfileMutation.mutate(formData)
    }
    else{
      mutation.mutate(data)
    }
  }

  //================================================
  return (
    <form
      className={`${updateForm && "h-[90%] overflow-auto"} 
      md:px-16 px-8 py-6 flex flex-col mx-auto my-9 items-center gap-4 w-fit 
      rounded-lg bg-[#FFFFFF] shadow-xl`}
      onSubmit={handleSubmit(onSubmit)}
    >

      {/* 1) Signup Form Heading */}
      <div className="flex flex-col gap-2 justify-center items-center mb-2">
        <h3 className="font-semibold text-2xl">{updateForm ? "Update Profile Form" : "Sign up"}</h3>
        <p>{updateForm ? "" : "Welcome to FizzBuzzK Lab! Please join us!"}</p>
      </div>

      {/* 2) Username field */}
      {/* ...register() is from React Hook Form */}
      <div>
        <Label htmlFor="username">Username</Label>

        <Input
          type="text"
          id="username"
          placeholder="Enter username"
          {...register("username", {
            required: "Username is required",
            minLength: {
              value: 1,
              message: "Username must be at least 1 characters",
            },
          })}
          className="border-2 border-[#141624] focus:outline-0 h-[40px] w-[300px]"
        />
        
        {errors?.username?.message && 
          (<InputError error={errors.username.message} />)
        }
      </div>

      {/* 3) Email field */}
      <div>
        <Label htmlFor="email">Email</Label>

        <Input
          type="email"
          id="email"
          placeholder="example@fiu.edu"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: "Entered value does not match email format",
            },
          })}
          className="border-2 border-[#141624] focus:outline-0 h-[40px] w-[300px]"
        />

        {errors?.username?.message && 
        (<InputError error={errors.username.message} />)}
      </div>

      {/* 4) First Name field */}
      {/* ...register() is from React Hook Form */}
      <div>
        <Label htmlFor="first_name">First Name</Label>
        
        <Input
          type="text"
          id="first_name"
          placeholder="Enter first name"
          {...register("first_name", {
            required: "Firstname is required",
            minLength: {
              value: 1,
              message: "Firstname must be at least 1 characters",
            },
          })}
          className="border-2 border-[#141624] focus:outline-0 h-[40px] w-[300px]"
        />

        {errors?.first_name?.message && 
        (<InputError error={errors.first_name.message} />)}
      </div>

      {/* 5) Last Name field */}
      <div>
        <Label htmlFor="last_name">Last Name</Label>

        <Input
          type="text"
          id="last_name"
          placeholder="Enter last name"
          {...register("last_name", {
            required: "Lastname is required",
            minLength: {
              value: 1,
              message: "Lastname must be at least 1 characters",
            },
          })}
          className="border-2 border-[#141624] focus:outline-0 h-[40px] w-[300px]"
        />

        {errors?.last_name?.message && 
        (<InputError error={errors.last_name.message} />)}
      </div>

      
      {/* 6) Bio field (only when updating) */}
      {updateForm && 
        <div>
          <Label htmlFor="content">Bio</Label>

          <Textarea
            id="content"
            placeholder="Tell us more about you"
            {...register("bio", {
              required: "Your bio is required",
              minLength: {
                value: 10,
                message: "The content must be at least 10 characters",
              },
            })}
            className="border-2 border-[#141624] focus:outline-0 h-[180px] w-[300px] text-justify"
          />

          {errors?.bio?.message && 
            (<InputError error={errors.bio.message} />)
          }
        </div>
      }

      {/* 7) Profile Image field (only when updating) */}
      {updateForm && 
        <div className="w-full">
          <Label htmlFor="profile_picture">Profile Picture</Label>

          <Input
            type="file"
            id="picture"
            {...register("profile_picture", {
              required: false,
            })}
            className="border-2 border-[#141624] focus:outline-0 h-[40px] w-full max-sm:w-[300px] max-sm:text-[14px]"
          />
        </div>
      }

      {/* 8) Password field (when not updating) */}
      {updateForm || 
        <div>
          <Label htmlFor="password">Password</Label>

          <Input
            type="password"
            id="password"
            placeholder="Enter password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },
            })}
            className="border-2 border-[#141624] focus:outline-0 h-[40px] w-[300px]"
          />

          {errors?.password?.message && 
          (<InputError error={errors.password.message} />)}
        </div>
      }

      {/* 9) Confirm Password field (when not updating) */}
      {updateForm || 
        <div>
          <Label htmlFor="confirmPassword">Confirm Password</Label>

          <Input
            type="password"
            id="confirmPassword"
            placeholder="Confirm password"
            {...register("confirmPassword", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },

              // custom validation function
              validate: (value) => value === password || "Passwords do not match",
            })}
            className="border-2 border-[#141624] focus:outline-0 h-[40px] w-[300px]"
          />

          {errors?.confirmPassword?.message && 
            (<InputError error={errors.confirmPassword.message} />)
          }
        </div>
      }

      {/* 10) Spinner in button */}
      <div className="w-full flex items-center justify-center flex-col my-4">
        {updateForm ? 
        (
          <button className="bg-[#081E3F] text-white w-full py-3 px-2 rounded-md flex items-center justify-center gap-2">
            {updateProfileMutation.isPending ? 
            (
              <>
                <SmallSpinner />
                <SmallSpinnerText text="Updating user..." />
              </>
            ) : 
            (
              <SmallSpinnerText text="Update user profile" />
            )}
          </button>
        ) : 
        (
          <button className="bg-[#081E3F] text-white w-full py-3 px-2 rounded-md flex items-center justify-center gap-2">
            {mutation.isPending ? 
            (
              <>
                <SmallSpinner />
                <SmallSpinnerText text="Creating user..." />
              </>
            ) : 
            (
              <SmallSpinnerText text="Signup" />
            )}
          </button>
        )}

        {/* 11) Signin text link (below button) */}
        {updateForm || 
          <p className="text-[14px]">
            Already have an account? <Link to="/signin">Sign In</Link>
          </p>
        }
      </div>
    </form>
  );
};


export default SignupPage;

