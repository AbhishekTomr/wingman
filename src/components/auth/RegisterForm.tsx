"use client";
import { registerSchema, RegisterSchema } from "@/lib/schemas/registerSchema";
import { Button, Card, CardBody, CardHeader, Input } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";

function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
  });

  const onSubmit = (data: RegisterSchema) => {
    console.log("data", data);
  };

  return (
    <Card className="w-2/5 mx-auto">
      <CardHeader className="flex justify-center flex-col">
        <h1 className="font-semibold text-secondary text-3xl">Register</h1>
        <p className="text-neutral-500">Create a new account</p>
      </CardHeader>
      <CardBody>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <Input
              defaultValue=""
              type="text"
              label={"First Name"}
              variant={"bordered"}
              {...register("first_name")}
              isInvalid={!!errors.first_name}
              errorMessage={errors.first_name?.message}
            />
            <Input
              defaultValue=""
              type="text"
              label={"Last Name"}
              variant={"bordered"}
              {...register("last_name")}
              isInvalid={!!errors.last_name}
              errorMessage={errors.last_name?.message}
            />
            <Input
              defaultValue=""
              type="text"
              label={"Email"}
              variant={"bordered"}
              {...register("email")}
              isInvalid={!!errors.email}
              errorMessage={errors.email?.message}
            />
            <Input
              defaultValue=""
              type="password"
              label={"Password"}
              variant={"bordered"}
              {...register("password")}
              isInvalid={!!errors.password}
              errorMessage={errors.password?.message}
            />
            <Button
              className=""
              color="secondary"
              fullWidth
              type="submit"
              isDisabled={!isValid}
            >
              Login
            </Button>
          </div>
        </form>
      </CardBody>
    </Card>
  );
}

export default RegisterForm;
