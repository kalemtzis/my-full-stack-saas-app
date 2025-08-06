import Header from "@/components/header";
import TransformationForm from "@/components/transformations/transformation-form";
import { transformationTypes } from "@/constants";
import { getUserById } from "@/lib/userActions";
import { SearchParamsProps, TransformationTypeKey } from "@/types";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import React from "react";

const AddTransformationTypePage = async ({
  params: { type },
}: SearchParamsProps) => {
  const transformation = transformationTypes[type];
  const { userId } = await auth();

  if (!userId) redirect("/sign-in");

  const user = await getUserById(userId);

  return (
    <div className="min-h-screen flex flex-col items-center">
      <Header
        title={transformation.title}
        description={transformation.subTitle}
      />
      <section className="mt-10">
        <TransformationForm
          action="Add"
          userId={user.id}
          type={transformation.type as TransformationTypeKey}
          creditBalance={user.credit}
        />
      </section>
    </div>
  );
};

export default AddTransformationTypePage;
