"use client"
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import React from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button';
import { zodResolver } from '@hookform/resolvers/zod'
import { registerSchema, registerSchemaType } from '@/schema/Register.shema'

import { useRouter } from 'next/navigation'
import Link from 'next/link'



export default function Register() {

  const router = useRouter()
   
const form =   useForm<registerSchemaType>({
    defaultValues : {
    name: "",
    email:"",
    password:"",
    rePassword:"",
    phone:"" ,
    },
    resolver : zodResolver(registerSchema)
  })
  
  const {handleSubmit} = form

  function handleRegister(values : registerSchemaType) {
     console.log(values);
     
  }
  
return <>
  <div className="container w-[90%] lg:w-[50%] mx-auto my-5">
    
    <div className="text-center mb-8 mt-6">

      <div className="relative inline-flex mb-4">
        <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping"></div>
        <div className="relative bg-linear-to-tr from-blue-500 to-blue-400 p-4 rounded-2xl shadow-lg shadow-blue-200 dark:shadow-none">
          <i className="fa-solid fa-user-plus text-2xl text-white"></i>
        </div>
      </div>

     
      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
        Create Account
      </h1>
      <p className="text-gray-500 dark:text-slate-400 mt-2 font-medium w-[85%] mx-auto">
        Join our community and start shopping today
      </p>

  
      <div className="flex items-center justify-center gap-1 mt-5">
        <span className="h-1.5 w-8 bg-blue-500 rounded-full"></span>
        <span className="h-1.5 w-2 bg-gray-200 dark:bg-slate-700 rounded-full"></span>
        <span className="h-1.5 w-2 bg-gray-200 dark:bg-slate-700 rounded-full"></span>
      </div>
    </div>

    <form 
      onSubmit={handleSubmit(handleRegister)} 
      className="mt-12  max-w-md mx-auto p-8 bg-linear-to-br from-white via-blue-50 to-blue-100 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 rounded-3xl shadow-xl border dark:border-slate-800"
    >

      {/* Name Field */}
      <FieldGroup className="mb-5">
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="w-full">
              <FieldLabel className="block text-gray-700 dark:text-slate-200 font-medium mb-2">Name</FieldLabel>
              <Input
                {...field}
                type="text"
                autoComplete="off"
                aria-invalid={fieldState.invalid}
                className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 dark:bg-slate-800 dark:text-white ${
                  fieldState.invalid
                    ? 'border-red-500 focus:ring-red-300 dark:focus:ring-red-900/50'
                    : 'border-gray-300 dark:border-slate-700 focus:ring-blue-300 dark:focus:ring-emerald-900/50'
                } focus:outline-none focus:ring-2`}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      {/* Email Field */}
      <FieldGroup className="mb-5">
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel className="block text-gray-700 dark:text-slate-200 font-medium mb-2">Email</FieldLabel>
              <Input
                {...field}
                type="email"
                autoComplete="off"
                aria-invalid={fieldState.invalid}
                className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 dark:bg-slate-800 dark:text-white ${
                  fieldState.invalid
                    ? 'border-red-500 focus:ring-red-300 dark:focus:ring-red-900/50'
                    : 'border-gray-300 dark:border-slate-700 focus:ring-blue-300 dark:focus:ring-emerald-900/50'
                } focus:outline-none focus:ring-2`}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      {/* Password Field */}
      <FieldGroup className="mb-5">
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel className="block text-gray-700 dark:text-slate-200 font-medium mb-2">Password</FieldLabel>
              <Input
                {...field}
                type="password"
                autoComplete="off"
                aria-invalid={fieldState.invalid}
                className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 dark:bg-slate-800 dark:text-white ${
                  fieldState.invalid
                    ? 'border-red-500 focus:ring-red-300 dark:focus:ring-red-900/50'
                    : 'border-gray-300 dark:border-slate-700 focus:blue-emerald-300 dark:focus:ring-emerald-900/50'
                } focus:outline-none focus:ring-2`}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      {/* Confirm Password Field */}
      <FieldGroup className="mb-5">
        <Controller
          name="rePassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel className="block text-gray-700 dark:text-slate-200 font-medium mb-2">Confirm Password</FieldLabel>
              <Input
                {...field}
                type="password"
                autoComplete="off"
                aria-invalid={fieldState.invalid}
                className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 dark:bg-slate-800 dark:text-white ${
                  fieldState.invalid
                    ? 'border-red-500 focus:ring-red-300 dark:focus:ring-red-900/50'
                    : 'border-gray-300 dark:border-slate-700 focus:ring-blue-300 dark:focus:ring-emerald-900/50'
                } focus:outline-none focus:ring-2`}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      {/* Phone Field */}
      <FieldGroup className="mb-6">
        <Controller
          name="phone"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel className="block text-gray-700 dark:text-slate-200 font-medium mb-2">Phone</FieldLabel>
              <Input
                {...field}
                type="tel"
                autoComplete="off"
                aria-invalid={fieldState.invalid}
                className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 dark:bg-slate-800 dark:text-white ${
                  fieldState.invalid
                    ? 'border-red-500 focus:ring-red-300 dark:focus:ring-red-900/50'
                    : 'border-gray-300 dark:border-slate-700 focus:ring-blue-300 dark:focus:ring-emerald-900/50'
                } focus:outline-none focus:ring-2`}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      {/* Submit Button */}
      <Button
        type="submit"
        className="w-full py-3 bg-blue-600 dark:bg-blue-500 text-white font-bold rounded-2xl shadow-lg hover:bg-blue-700 dark:hover:bg-blue-600 transform hover:scale-105 transition-all duration-300"
      >
       Sign up
      </Button>

      {/* Extra */}
      <p className="text-center mt-4 text-gray-500 dark:text-slate-400">
        Already have an account? <Link href="/login" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">Sign in</Link>
      </p>
    </form>
  </div>
</>
}