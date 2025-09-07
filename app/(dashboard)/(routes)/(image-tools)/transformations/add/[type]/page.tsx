import Header from "@/components/header";
import TransformationForm from "@/components/transformations/transformation-form";
import {transformationTypes} from "@/constants";
import {SearchParamsProps, TransformationTypeKey} from "@/types";
import {redirect} from "next/navigation";
import React from "react";
import {getCurrentUser} from "@/lib/userActions";

const AddTransformationTypePage = async ({
                                           params,
                                         }: SearchParamsProps) => {
  const resolvedParams = await params;
  const {type} = resolvedParams;
  const transformation = transformationTypes[type];
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center">
      <Header
        title={transformation.title}
        description={transformation.subTitle}
      />
      <section className="mt-10">
        <TransformationForm
          action="Add"
          userId={user.id}
          type={transformation.type as TransformationTypeKey}
          creditBalance={user.credits}
        />
      </section>
    </div>
  );
};

export default AddTransformationTypePage;
