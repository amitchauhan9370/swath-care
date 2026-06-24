import { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import MoveUpOnRender from "../components/MoveUpOnRender";

const MyProfile = () => {
  const { backendUrl, token, userData, setUserData, loadUserProfileData } =
    useContext(AppContext);

  const [isEdit, setEdit] = useState(false);
  const [image, setImage] = useState(false);
  const [isMinor, setIsMinor] = useState(false);

  const today = new Date();
  const maxMinorDate =
    today.getFullYear() +
    "-" +
    String(today.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(today.getDate()).padStart(2, "0");
  const eighteenYrs = new Date(
    today.getFullYear() - 18,
    today.getMonth(),
    today.getDate()
  );
  const maxNormalDate =
    eighteenYrs.getFullYear() +
    "-" +
    String(eighteenYrs.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(eighteenYrs.getDate()).padStart(2, "0");

  const updateUserProfileData = async () => {
    try {
      if (userData.dob) {
        if (!isMinor && userData.dob > maxNormalDate) {
          toast.error("You must be at least 18 years old or check the minor box");
          return;
        }
        if (isMinor && userData.dob > maxMinorDate) {
          toast.error("Date of birth cannot be in the future");
          return;
        }
      }

      if (!userData.phone || userData.phone.length !== 10 || !/^\d+$/.test(userData.phone)) {
        toast.error("Phone number must be exactly 10 digits");
        return;
      }

      const formData = new FormData();
      formData.append("name", userData.name);
      formData.append("phone", userData.phone);
      formData.append("address", JSON.stringify(userData.address));
      formData.append("gender", userData.gender);
      formData.append("dob", userData.dob);

      image && formData.append("image", image);

      const { data } = await axios.post(
        backendUrl + "/api/user/update-profile",
        formData,
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message);
        loadUserProfileData();
        setEdit(false);
        setImage(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log("error:", error);
      toast.error(error.message);
    }
  };

  return (
    userData && (
      <MoveUpOnRender id="my-profile">
        <div className="max-w-lg flex flex-col gap-2 text-sm ">
          {isEdit ? (
            <label htmlFor="image">
              <div className="inline-block relative cursor-pointer">
                <img
                  className="w-36 rounded opacity-60"
                  src={image ? URL.createObjectURL(image) : userData.image}
                  alt=""
                />
                <img
                  className="w-10 absolute bottom-12 right-12"
                  src={image ? "" : assets.upload_icon}
                  alt=""
                />
              </div>
              <input
                onChange={(e) => setImage(e.target.files[0])}
                type="file"
                id="image"
                hidden
              />
            </label>
          ) : (
            <img className="w-36 rounded" src={userData.image} alt="" />
          )}
          {isEdit ? (
            <input
              className="bg-gray-50 dark:bg-gray-800 dark:text-white text-3xl font-medium max-w-60 mt-4 capitalize px-2"
              value={userData.name}
              type="text"
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, name: e.target.value }))
              }
            />
          ) : (
            <p className="font-medium text-3xl text-neutral-800 dark:text-neutral-100 mt-4 capitalize">
              {userData.name}
            </p>
          )}
          <hr className=" bg-zinc-400 dark:bg-zinc-600 h-[1px] border-none" />
          <div>
            <p className="text-neutral-500 dark:text-neutral-400 underline mt-3">
              CONTACT INFORMATION
            </p>
            <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700 dark:text-neutral-300">
              <p className="font-medium ">Email id:</p>
              <p className="text-blue-500">{userData.email}</p>
              <p className="font-medium">Phone:</p>
              {isEdit ? (
                <input
                  className="bg-gray-100 dark:bg-gray-800 dark:text-white max-w-52 px-2"
                  value={userData.phone}
                  type="text"
                  maxLength={10}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^\d*$/.test(value)) {
                      setUserData((prev) => ({ ...prev, phone: value }));
                    }
                  }}
                />
              ) : (
                <p className="text-blue-500">{userData.phone}</p>
              )}

              <p className="font-medium">Address:</p>
              {isEdit ? (
                <p>
                  <input
                    className="bg-gray-50 dark:bg-gray-800 dark:text-white px-2 mb-1"
                    value={userData.address?.line1}
                    type="text"
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line1: e.target.value },
                      }))
                    }
                  />
                  <br />
                  <input
                    className="bg-gray-50 dark:bg-gray-800 dark:text-white px-2"
                    value={userData.address?.line2}
                    type="text"
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line2: e.target.value },
                      }))
                    }
                  />
                </p>
              ) : (
                <p className="text-gray-500 dark:text-gray-400">
                  {userData.address.line1}

                  <br />
                  {userData.address.line2}
                </p>
              )}
            </div>
          </div>
          <div>
            <p className="text-neutral-500 dark:text-neutral-400 underline mt-3">BASIC INFORMATION</p>
            <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700 dark:text-neutral-300">
              <p className="font-medium">Gender:</p>
              {isEdit ? (
                <select
                  className="max-w-20 bg-gray-100 dark:bg-gray-800 dark:text-white"
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, gender: e.target.value }))
                  }
                  value={userData.gender}
                >
                  <option value="Male">Male</option>
                  <option value="female">female</option>
                </select>
              ) : (
                <p className="text-gray-400">{userData.gender}</p>
              )}

              <p className="font-medium">Birthday</p>
              {isEdit ? (
                <div>
                  <input
                    className="max-w-32 bg-gray-100 dark:bg-gray-800 dark:text-white px-2"
                    type="date"
                    max={isMinor ? maxMinorDate : maxNormalDate}
                    value={userData.dob}
                    onChange={(e) =>
                      setUserData((prev) => ({ ...prev, dob: e.target.value }))
                    }
                  />
                  <div className="flex items-center gap-2 mt-2">
                    <input
                      type="checkbox"
                      id="isMinor"
                      checked={isMinor}
                      onChange={(e) => setIsMinor(e.target.checked)}
                    />
                    <label htmlFor="isMinor" className="text-xs text-neutral-600">
                      Registering for a minor (under 18)
                    </label>
                  </div>
                </div>
              ) : (
                <p className="text-gray-400"> {userData.dob}</p>
              )}
            </div>
          </div>

          <div className="mt-10 ">
            {isEdit ? (
              <button
                className="border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all duration-100"
                onClick={updateUserProfileData}
              >
                Save information
              </button>
            ) : (
              <button
                className="border border-primary px-8 py-2 rounded-full  hover:bg-primary hover:text-white transition-all duration-100"
                onClick={() => setEdit(true)}
              >
                Edit
              </button>
            )}
          </div>
        </div>
      </MoveUpOnRender>
    )
  );
};

export default MyProfile;
