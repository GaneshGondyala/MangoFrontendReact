import { useForm } from 'react-hook-form';

 function HookForm() 
 {

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  function onSubmit(data) {
    console.log('Form Data:', data);

    alert('Form Submitted Successfully');

    reset();
  }

  return (
    <div>
      <h2>User Registration Hook Form</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        {/* First Name */}
        <div>
          <label>First Name</label>
          <br />
          <input
            type="text"
            {...register('firstName', {
              required: 'First Name is required'
            })}
          />
          {errors.firstName && (
            <p>{errors.firstName.message}</p>
          )}
        </div>

        <br />

        {/* Last Name */}
        <div>
          <label>Last Name</label>
          <br />
          <input
            type="text"
            {...register('lastName', {
              required: 'Last Name is required'
            })}
          />
          {errors.lastName && (
            <p>{errors.lastName.message}</p>
          )}
        </div>

        <br />

        {/* Gender */}
        <div>
          <label>Gender</label>
          <br />

          <input
            type="radio"
            value="Male"
            {...register('gender', {
              required: 'Gender is required'
            })}
          />
          Male

          <input
            type="radio"
            value="Female"
            {...register('gender')}
            style={{ marginLeft: '10px' }}
          />
          Female

          <br />

          {errors.gender && (
            <p>{errors.gender.message}</p>
          )}
        </div>

        <br />

        {/* Email */}
        <div>
          <label>Email</label>
          <br />
          <input
            type="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: 'Invalid Email Format'
              }
            })}
          />

          {errors.email && (
            <p>{errors.email.message}</p>
          )}
        </div>

        <br />

        {/* Phone */}
        <div>
          <label>Phone</label>
          <br />
          <input
            type="text"
            {...register('phone', {
              required: 'Phone Number is required',
              minLength: {
                value: 10,
                message: 'Phone Number must be at least 10 digits'
              }
            })}
          />

          {errors.phone && (
            <p>{errors.phone.message}</p>
          )}
        </div>

        <br />

        {/* Address */}
        <div>
          <label>Address</label>
          <br />
          <textarea
            rows="4"
            cols="40"
            {...register('address', {
              required: 'Address is required'
            })}
          />

          {errors.address && (
            <p>{errors.address.message}</p>
          )}
        </div>

        <br />

        {/* City */}
        <div>
          <label>City</label>
          <br />
          <input
            type="text"
            {...register('city', {
              required: 'City is required'
            })}
          />

          {errors.city && (
            <p>{errors.city.message}</p>
          )}
        </div>

        <br />

        {/* Country */}
        <div>
          <label>Country</label>
          <br />
          <select
            {...register('country', {
              required: 'Country is required'
            })}
          >
            <option value="">Select Country</option>
            <option value="India">India</option>
            <option value="USA">USA</option>
            <option value="UK">UK</option>
            <option value="Australia">Australia</option>
          </select>

          {errors.country && (
            <p>{errors.country.message}</p>
          )}
        </div>

        <br />

        <button type="submit">
          Submit
        </button>

        <button
          type="button"
          onClick={() => reset()}
          style={{ marginLeft: '10px' }}
        >
          Reset
        </button>

      </form>
    </div>
  );
}
export default HookForm;