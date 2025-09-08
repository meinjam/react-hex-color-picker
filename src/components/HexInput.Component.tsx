'use client';

import React, { useState } from 'react';
import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Sketch from '@uiw/react-color-sketch';

interface ColorFormData {
  color: string;
}

const DEFAULT_COLOR = '#000';
const hexColorRegex = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;

const schema = Yup.object({
  color: Yup.string()
    .required('Color is required')
    .test('is-hex', 'Invalid hex color', (value) => hexColorRegex.test(value || '')),
});

const HexInput = () => {
  const [showPicker, setShowPicker] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<ColorFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      color: DEFAULT_COLOR,
    },
  });

  const selectedColor = getValues('color');

  // Format and limit input
  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let input = e.target.value;

    // Always start with #
    if (!input.startsWith('#')) {
      input = '#' + input;
    }

    // Limit to 7 characters total (# + 6 hex)
    if (input.length > 7) {
      input = input.slice(0, 7);
    }

    setValue('color', input, { shouldValidate: true });
  };

  const onSubmit = (data: ColorFormData) => {
    console.log('hex color is: ', data.color);
    alert(`hex color is: ${data.color}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='border border-gray-300 rounded-md p-5 max-w-xl mx-auto my-10'>
      <div className='mb-5'>
        <label htmlFor='color' className='block font-medium mb-2'>
          Hex Color:
        </label>
        <div className='flex items-center gap-4 relative'>
          <input
            className='w-full uppercase px-3 py-2 border border-gray-300 rounded-md focus:outline-none duration-300 focus:border-purple-500'
            type='text'
            id='color'
            maxLength={7}
            placeholder='#FFFFFF'
            {...register('color')}
            onChange={handleColorChange}
          />

          <div
            onClick={() => setShowPicker(!showPicker)}
            style={{ backgroundColor: selectedColor }}
            className='absolute size-5 rounded-full right-3 top-1/2 -translate-y-1/2 cursor-pointer'
          ></div>

          {showPicker && (
            <div className='absolute right-3 top-full'>
              <Sketch
                color={selectedColor}
                onChange={(color) => {
                  setValue('color', color.hex, { shouldValidate: true });
                }}
                disableAlpha
                editableDisable
              />
            </div>
          )}
        </div>
        {errors.color && <small className='text-red-500 block text-xs mt-1.5'>{errors.color.message}</small>}
      </div>

      <button
        type='submit'
        className='bg-purple-600 duration-300 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-md cursor-pointer'
      >
        Submit
      </button>
    </form>
  );
};

export default HexInput;
