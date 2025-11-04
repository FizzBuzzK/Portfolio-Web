import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button"
import { registerUser, updateProfile } from "@/services/apiBlog";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


/**
 * 
 * @returns 
 */
const CreateUser = () => {
  
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [profileImage, setProfileImage] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const navigate = useNavigate();

  
  //================================================
  const handleRegister = async (e) => {
    e.preventDefault();

    if (password === confirmPassword) {
        try {
            await registerUser({"username":username, "profile_image": profileImage, "email":email, "first_name":firstName, "last_name":lastName});
            alert('successful registration')
            navigate('/')
        } 
        catch {
            alert('error registering')
        }
    } 
    else {
        alert('password and confirm password are not identical')
    }
  }

  //================================================
  return (
    
    <div className="h-[90%] overflow-auto md:px-16 px-8 py-6 
    flex flex-col mx-auto my-9 items-center gap-4 w-fit rounded-lg bg-[#FFFFFF] shadow-xl">

      {/* 1) Signup Form Heading */}
      <div className="flex flex-col gap-2 justify-center items-center mb-2">
        <h3 className="font-semibold text-2xl">SignUp Form</h3>
      </div>

      <fieldset>
        <form action="#" method="get">

          {/* 2) Username field */}
          <div>
            <Label htmlFor="username">Username</Label>
            <Input type="text" id="username" placeholder="Enter username" name="username" value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border-2 border-[#141624] focus:outline-0 h-[40px] w-[400px] max-sm:w-[300px] max-sm:text-[14px]"/>
          </div>

          {/* 3) First Name field */}
          <div>
            <Label htmlFor="first_name">First Name</Label>
            <Input type="text" id="first_name" placeholder="Enter first name" name="first_name" value={firstName}
            onChange={(e) => setFirstName(e.target.value)} 
            className="border-2 border-[#141624] focus:outline-0 h-[40px] w-[400px] max-sm:w-[300px] max-sm:text-[14px]"/>
          </div>
            
          {/* 4) Last Name field */}
          <div>
            <Label htmlFor="last_name">Last Name</Label>
            <Input type="text" id="last_name" placeholder="Enter last name" name="last_name" value={lastName}
            onChange={(e) => setLastName(e.target.value)} 
            className="border-2 border-[#141624] focus:outline-0 h-[40px] w-[400px] max-sm:w-[300px] max-sm:text-[14px]"/>
          </div>

          {/* 5) Email field */}
          <div>
            <Label htmlFor="email">Email</Label>
            <Input type="email" id="email" placeholder="Enter email" name="email" value={email}
            onChange={(e) => setEmail(e.target.value)} 
            className="border-2 border-[#141624] focus:outline-0 h-[40px] w-[400px] max-sm:w-[300px] max-sm:text-[14px]"/>
          </div>

          {/* 6) Profile Image field */}
          <div className="w-full">
            <Label htmlFor="profile_picture">Profile Picture</Label>
            <Input type="file" id="profile_picture"
            onChange={(e) => setProfileImage(e.target.files[0])} 
            className="border-2 border-[#141624] focus:outline-0 h-[40px] w-full max-sm:w-[300px] max-sm:text-[14px]"/>
          </div>

          {/* 7) Password field */}
          <div>
            <Label htmlFor="password">Password</Label>
            <Input type="password" id="password" placeholder="Enter password"
            onChange={(e) => setPassword(e.target.value)}
            className="border-2 border-[#141624] focus:outline-0 h-[40px] w-[400px] max-sm:w-[300px] max-sm:text-[14px]"/>
          </div>
          
          {/* 8) Confirm Password field */}
          <div>
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input type="password" id="confirmPassword" placeholder="Confirm password"
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="border-2 border-[#141624] focus:outline-0 h-[40px] w-[400px] max-sm:w-[300px] max-sm:text-[14px]"/>
          </div>
            
          {/* 9) Spinner in button */}
          <div className="w-full flex items-center justify-center flex-col my-4">
            <Button type="submit" value="Submit" 
            onClick={(e) => handleRegister(e)} 
            className="bg-[#081E3F] text-white text-[16px] 
            w-full py-3 px-2 rounded-md flex items-center justify-center gap-2">Sign Up</Button>
          </div>
        </form>
      </fieldset>
    </div>
  );
};


export default CreateUser;

