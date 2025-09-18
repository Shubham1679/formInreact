// MyForm.jsx
import React from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import FormRow from "./FormRow";
import InputField from "./InputField";
import TextareaField from "./TextareaField";
import DateMediaField from "./DateMediaField";
import SelectField from "./SelectField";
import FileUpload from "./FileUpload";

const schema = Yup.object().shape({
  brand: Yup.string().required("Brand is required"),
  campaignName: Yup.string().required("Campaign name is required"),
  description: Yup.string().required("Description is required"),
  startDate: Yup.date()
    .required("Start date is required")
    .typeError("Invalid date"),
  endDate: Yup.date()
    .required("End date is required")
    .typeError("Invalid date")
    .min(Yup.ref("startDate"), "End date must be after start date"),
  mediaType: Yup.string().required("Please select media type"),
  campaignMedia: Yup.mixed()
    .test(
      "required",
      "Campaign media file is required",
      (value) => value instanceof File
    )
    .nullable(),
  googleSheetUrl: Yup.string().url("Must be a valid URL").nullable(), // optional
});

const MyForm = () => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      campaignMedia: null,
      googleSheetUrl: "",
    },
  });

  const onSubmit = (data) => {
    console.log("Form Submitted:", data);
    const formData = new FormData();
    for (const key in data) {
      if (key === "campaignMedia" && data[key] instanceof File) {
        formData.append(key, data[key], data[key].name);
      } else {
        formData.append(key, data[key]);
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-7xl w-full bg-white p-6 sm:p-8 rounded-2xl shadow-lg"
    >
      {/* Form Heading */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Campaign Details</h2>
        <p className="text-gray-600 text-sm mt-1">
          Please fill out the following information to create your campaign.
        </p>
      </div>

      {/* Brand */}
      <FormRow
        label={
          <div>
            Brand
            <p className="text-gray-500 text-sm font-normal">
              Select the Name of the brand which is associated with the campaign
            </p>
          </div>
        }
        error={errors.brand}
        render={() => (
          <SelectField
            name="brand"
            register={register}
            error={errors.brand}
            options={[
              { value: "", label: "Select Brand", disabled: true },
              { value: "Nike", label: "Nike" },
              { value: "Adidas", label: "Adidas" },
              { value: "Puma", label: "Puma" },
            ]}
            className="w-full border border-gray-300 rounded-md p-2 text-sm text-gray-700"
          />
        )}
      />

      {/* Campaign Name */}
      <FormRow
        label={
          <div>
            Campaign Name
            <p className="text-gray-500 text-sm font-normal">
              This will be the name of the campaign
            </p>
          </div>
        }
        error={errors.campaignName}
        render={() => (
          <InputField
            name="campaignName"
            placeholder="Enter campaign name"
            register={register}
            error={errors.campaignName}
            className="w-full border border-gray-300 rounded-md p-2 text-sm"
          />
        )}
      />

      {/* Description */}
      <FormRow
        label={
          <div>
            Campaign Description
            <p className="text-gray-500 text-sm font-normal">
              Add the description which is associated with the campaign
            </p>
          </div>
        }
        error={errors.description}
        render={() => (
          <TextareaField
            name="description"
            placeholder="Enter description"
            register={register}
            error={errors.description}
            className="w-full border border-gray-300 rounded-md p-2 text-sm"
          />
        )}
      />

      {/* Divider Line */}
      <hr className="my-6 border-t border-gray-300 w-full" />

      {/* Date Range */}
      <FormRow
        label="Campaign Date"
        error={errors.startDate || errors.endDate}
        render={() => (
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <div className="flex-1">
              <input
                type="date"
                {...register("startDate")}
                className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              {errors.startDate && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.startDate.message}
                </p>
              )}
            </div>
            <div className="flex-1">
              <input
                type="date"
                {...register("endDate")}
                className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              {errors.endDate && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.endDate.message}
                </p>
              )}
            </div>
          </div>
        )}
      />

      {/* Media Types */}
      <DateMediaField register={register} errors={errors} />

      {/* Campaign Media File Upload */}
      <div className="mb-6">
        <label
          htmlFor="campaign-media-upload"
          className="block text-gray-700 text-sm font-bold mb-2"
        >
          Upload Creatives
        </label>
        <p className="text-gray-500 text-sm mb-4">
          Upload the creatives you want to wrap the media
        </p>
        <Controller
          name="campaignMedia"
          control={control}
          render={({ field: { onChange, onBlur, value, name } }) => (
            <FileUpload
              name={name}
              value={value}
              onChange={onChange}
              onBlur={onBlur}
              error={errors.campaignMedia}
            />
          )}
        />
        {errors.campaignMedia && (
          <p className="text-red-500 text-sm mt-1">
            {errors.campaignMedia.message}
          </p>
        )}
      </div>

      {/* Google Sheet URL */}
<div className="mb-6">
  <label
    htmlFor="googleSheetUrl"
    className="block text-gray-700 text-sm font-bold mb-1"
  >
    Google Sheet URL
  </label>
  <p className="text-gray-500 text-xs font-normal mb-2">
    Paste the link to your Google Sheet (optional)
  </p>
  <InputField
    name="googleSheetUrl"
    register={register}
    error={errors.googleSheetUrl}
    placeholder="https://docs.google.com/spreadsheets/..."
    type="url"
    className="w-full border border-gray-300 rounded-md p-2 text-sm"
  />
  {errors.googleSheetUrl && (
    <p className="text-red-500 text-xs mt-1">
      {errors.googleSheetUrl.message}
    </p>
  )}
</div>

      {/* Submit */}
      <div className="mt-8 flex justify-end">
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-md shadow hover:bg-blue-700 text-sm"
        >
          Submit
        </button>
      </div>
    </form>
  );
};

export default MyForm;
