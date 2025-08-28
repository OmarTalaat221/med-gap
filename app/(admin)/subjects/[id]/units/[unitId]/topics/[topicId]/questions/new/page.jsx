"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import CreateMCQQuestion from "../../../../../../../../../../components/questions/MCQ";
import TrueFalseQuestion from "../../../../../../../../../../components/questions/TrueOrFalse";
import EssayQuestionInput from "../../../../../../../../../../components/questions/Essay";
import CreateQuestion from "../../../../../../../../../../drafts/McqAndEndpoint";

export default function NewQuestionPage() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type");

  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [answer, setAnswer] = useState("");

  const renderForm = () => {
    if (type === "mcq" || true) {
      return (
       <CreateMCQQuestion />
      );
    }

    if (type === "truefalse") {
      return (
       <TrueFalseQuestion />
      );
    }

    if (type === "essay") {
      return (
       <EssayQuestionInput />
      );
    }

    return <p className="text-red-500">Please select a valid type in the URL.</p>;
  };

  return (
    <div>
      <div className=" rounded shadow space-y-4">
    <CreateQuestion />

        {/* {renderForm()} */}
      </div>
    </div>
  );
}
