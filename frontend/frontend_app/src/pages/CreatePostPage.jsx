import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
} from "@/components/ui/select";

import { Controller, useForm } from "react-hook-form";
import InputError from "@/ui_components/InputError";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog, updateBlog } from "@/services/apiBlog";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import SmallSpinner from "@/ui_components/SmallSpinner";
import SmallSpinnerText from "@/ui_components/SmallSpinnerText";
import LoginPage from "./LoginPage";
import { useState } from "react";


/**
 * 
 * @param {*} param0 
 * @returns 
 */
const CreatePostPage = ({ blog, isAuthenticated }) => {

  //================================================
  const { register, handleSubmit, formState, control } = useForm({
    defaultValues: blog ? blog : {},
  });

  //================================================
  const { errors } = formState;
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const blogID = blog?.id;

  const [removeIds, setRemoveIds] = useState([]);

  //================================================
  const updateMutation = useMutation({
    mutationFn: ({ data, id }) => updateBlog(data, id),
    onSuccess: () => {
      navigate("/");
      toast.success("Your post has been updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
    onError: (err) => {
      toast.error(err.message || "Error updating blog");
      console.error("Error updating blog", err);
    },
  });

  //================================================
  const createMutation = useMutation({
    mutationFn: (data) => createBlog(data),
    onSuccess: () => {
      toast.success("New post added successfully");
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      navigate("/");
    },
    onError: (err) => {
      toast.error(err.message || "Error creating blog");
      console.error("Error creating blog", err);
    },
  });

  //================================================
  function onSubmit(data) {

    const formData = new FormData();
    formData.append("headline", data.headline);
    formData.append("content", data.content);

    if (data.category) formData.append("category", data.category);
    if (data.language) formData.append("language", data.language);

    if (data.web_app_link_1) formData.append("web_app_link_1", data.web_app_link_1.trim());
    if (data.web_app_link_2) formData.append("web_app_link_2", data.web_app_link_2.trim());
    if (data.web_app_link_3) formData.append("web_app_link_3", data.web_app_link_3.trim());

    // Featured image (single)
    if (data.featured_image && data.featured_image[0]) {
      const file = data.featured_image[0];

      if (file && file !== "/") {
        formData.append("featured_image", file);
      }
    }

    // Multiple gallery images
    if (data.new_images && data.new_images.length) {

      Array.from(data.new_images).forEach((file) => {
        if (file) formData.append("new_images", file);
      });
    }

    if (blog && removeIds.length) {
      removeIds.forEach((id) => formData.append("remove_image_ids", id));
    }

    if(blog && blogID){
      updateMutation.mutate({ data: formData, id: blogID });
    } 
    else{
      createMutation.mutate(formData);
    }
  }

  //================================================
  if (isAuthenticated === false) return <LoginPage />;


  //================================================
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`${blog && "h-[90%] overflow-auto"} md:px-16 px-8 py-6 flex flex-col mx-auto my-9 items-center 
      gap-6 w-fit rounded-lg bg-[#FFFFFF] shadow-xl`}
      encType="multipart/form-data"
    >

      {/* Title / Subtitle */}
      <div className="flex flex-col gap-2 justify-center items-center mb-2">
        <h3 className="font-semibold text-2xl max-sm:text-xl">
          {blog ? "Update Post" : "Create Post"}
        </h3>

        <p className="max-sm:text-[14px]">
          {blog
            ? "Do you want to update your post?"
            : "Create a new post and share your ideas."}
        </p>
      </div>

      {/* Headline */}
      <div>
        <Label htmlFor="headline">Headline</Label>

        <Input
          type="text"
          id="headline"
          {...register("headline", {
            required: "Blog's headline is required",
            minLength: { value: 3, message: "The headline must be at least 3 characters" },
          })}
          placeholder="Give your post a headline"
          className="border-2 border-[#141624] focus:outline-0 h-[40px] w-[400px] 
          max-sm:w-[300px] max-sm:text-[14px]"
        />

        {errors?.headline?.message && <InputError error={errors.headline.message} />}
      </div>

      {/* Content */}
      <div>
        <Label htmlFor="content">Content</Label>

        <Textarea
          id="content"
          placeholder="Write your blog post"
          {...register("content", {
            required: "Blog's content is required",
            minLength: { value: 10, message: "The content must be at least 10 characters" },
          })}
          className="border-2 border-[#141624] focus:outline-0 h-[180px] w-[400px] text-justify 
          max-sm:w-[300px] max-sm:text-[14px]"
        />

        {errors?.content?.message && <InputError error={errors.content.message} />}
      </div>

      {/* Category */}
      <div className="w-full">
        <Label htmlFor="category">Category</Label>

        <Controller
          name="category"
          control={control}
          rules={{ required: "Blog's category is required" }}
          render={({ field, fieldState }) => (
            <>
              <Select value={field.value ?? ""} onValueChange={field.onChange}>
                <SelectTrigger id="category" className="w-[180px]">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent position="popper" sideOffset={4}>
                  <SelectGroup>
                    <SelectLabel>Categories</SelectLabel>
                    <SelectItem value="Full Stack/Software Engineering">
                      Full Stack/Software Engineering
                    </SelectItem>
                    <SelectItem value="ML/Data Science">ML/Data Science</SelectItem>
                    <SelectItem value="Data Analytics">Data Analytics</SelectItem>
                    <SelectItem value="AI">AI</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              {fieldState.error?.message && (
                <InputError error={fieldState.error.message} />
              )}
            </>
          )}
        />
      </div>

      {/* Language */}
      <div className="w-full">
        <Label htmlFor="language">Language</Label>

        <Controller
          name="language"
          control={control}
          rules={{ required: "Blog's language is required" }}
          render={({ field, fieldState }) => (
            <>
              <Select value={field.value ?? ""} onValueChange={field.onChange}>
                <SelectTrigger id="language" className="w-[180px]">
                  <SelectValue placeholder="Select a language" />
                </SelectTrigger>

                <SelectContent position="popper" sideOffset={4}>
                  <SelectGroup>
                    <SelectLabel>Languages</SelectLabel>
                    <SelectItem value="Python">Python</SelectItem>
                    <SelectItem value="JavaScript">JavaScript</SelectItem>
                    <SelectItem value="Java">Java</SelectItem>
                    <SelectItem value="SQL">SQL</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>

              {fieldState.error?.message && (
                <InputError error={fieldState.error.message} />
              )}
            </>
          )}
        />
      </div>

      {/* Links */}
      <div className="w-full space-y-3">
        <Label>Project/Web App Links (optional)</Label>

        <div>
          <Label htmlFor="web_app_link_1">App Link</Label>

          <Input
            type="text"
            id="web_app_link_1"
            placeholder="https://example.com"
            {...register("web_app_link_1")}
            className="border-2 border-[#141624] focus:outline-0 h-[40px] w-full 
            max-sm:w-[300px] max-sm:text-[14px]"
          />
        </div>

        <div>
          <Label htmlFor="web_app_link_2">LinkedIn Link</Label>

          <Input
            type="text"
            id="web_app_link_2"
            placeholder="https://www.linkedin.com/in/username"
            {...register("web_app_link_2")}
            className="border-2 border-[#141624] focus:outline-0 h-[40px] w-full 
            max-sm:w-[300px] max-sm:text-[14px]"
          />
        </div>

        <div>
          <Label htmlFor="web_app_link_3">GitHub Link</Label>

          <Input
            type="text"
            id="web_app_link_3"
            placeholder="https://github.com/username/project"
            {...register("web_app_link_3")}
            className="border-2 border-[#141624] focus:outline-0 h-[40px] w-full 
            max-sm:w-[300px] max-sm:text-[14px]"
          />
        </div>
      </div>


      {/* Featured image (single) */}
      <div className="w-full">
        <Label htmlFor="featured_image">Featured Image</Label>

        <Input
          type="file"
          id="featured_image"
          accept="image/*"
          {...register("featured_image", {
            required: blog ? false : "Blog's featured image is required",
          })}
          className="border-2 border-[#141624] focus:outline-0 h-[40px] w-full 
          max-sm:w-[300px] max-sm:text-[14px]"
        />

        {errors?.featured_image?.message && 
        (
          <InputError error={errors.featured_image.message} />
        )}
      </div>

      {/* Gallery images (multiple) */}
      <div className="w-full">
        <Label htmlFor="new_images">Gallery Images (optional)</Label>

        <Input
          type="file"
          id="new_images"
          accept="image/*"
          multiple
          {...register("new_images")}
          className="border-2 border-[#141624] focus:outline-0 h-[40px] w-full 
          max-sm:w-[300px] max-sm:text-[14px]"
        />

        <p className="text-xs text-gray-500 mt-1">You can select multiple images.</p>
      </div>


      {/* Submit */}
      <div className="w-full flex items-center justify-center flex-col my-4">
        {blog ? 
        (
          <button
            disabled={updateMutation.isPending}
            className="bg-[#081E3F] text-white w-full py-3 px-2 rounded-md flex items-center justify-center gap-2"
          >
            {updateMutation.isPending ? 
            (
              <>
                <SmallSpinner /> <SmallSpinnerText text="Updating post..." />
              </>
            ) : 
            (
              <SmallSpinnerText text="Update post" />
            )}
          </button>
        ) : 
        (
          <button
            disabled={createMutation.isPending}
            className="bg-[#081E3F] text-white w-full py-3 px-2 rounded-md flex items-center justify-center gap-2"
          >
            {createMutation.isPending ? 
            (
              <>
                <SmallSpinner /> <SmallSpinnerText text="Creating post..." />
              </>
            ) : 
            (
              <SmallSpinnerText text="Create post" />
            )}
          </button>
        )}
      </div>
    </form>
  );
};

export default CreatePostPage;





