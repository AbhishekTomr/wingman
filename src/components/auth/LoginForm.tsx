"use client";
import { Button, Card, CardBody, CardHeader, Input } from "@heroui/react";
import { error } from "console";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

type Props = {};

function LoginForm({}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm();

  const onSubmit = (data: any) => {
    console.log("data", data);
  };

  return (
    <Card className="w-2/5 mx-auto">
      <CardHeader className="flex justify-center flex-col">
        <h1 className="font-semibold text-secondary text-3xl">Login</h1>
        <p className="text-neutral-500">Welcome back to wingman</p>
      </CardHeader>
      <CardBody>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <Input
              defaultValue=""
              type="text"
              label={"Email"}
              variant={"bordered"}
              {...register("email", {
                required: "Email is required",
              })}
              isInvalid={!!errors.email}
              errorMessage={errors.email?.message as string}
            />
            <Input
              defaultValue=""
              type="password"
              label={"Password"}
              variant={"bordered"}
              {...register("password", {
                required: "Password is required",
              })}
              isInvalid={!!errors.password}
              errorMessage={errors.password?.message as string}
            />
            <Button
              className=""
              color="secondary"
              fullWidth
              type="submit"
              // disabled={!formState.isValid}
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

export default LoginForm;
