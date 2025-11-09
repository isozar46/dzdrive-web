"use client";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useState } from "react";
import { useTranslations } from "next-intl";
const Question = () => {
  const styles = {
    bgColor: "#ffffff",
    textColor: "#1e1b1c",
    subTextColor: "#EAEAEA",
    hoverTextColor: "#ffcc00",
  };
  const [expanded, setExpanded] = useState<Set<number>>(new Set());
  const handleChange = (index: number) => {
    setExpanded((prev) => {
      const newExpanded = new Set(prev);
      if (newExpanded.has(index)) {
        newExpanded.delete(index); // Close if it's already open
      } else {
        newExpanded.add(index); // Open if it's closed
      }
      return newExpanded;
    });
  };
  const t = useTranslations("landing.faq_section");
  const QuestionList = [
    {
      question: t("questions.0.question"),
      answer: t("questions.0.answer"),
    },
    {
      question: t("questions.1.question"),
      answer: t("questions.1.answer"),
    },
    {
      question: t("questions.2.question"),
      answer: t("questions.2.answer"),
    },
    {
      question: t("questions.3.question"),
      answer: t("questions.3.answer"),
    },
    {
      question: t("questions.4.question"),
      answer: t("questions.4.answer"),
    },
    {
      question: t("questions.5.question"),
      answer: t("questions.5.answer"),
    },
    {
      question: t("questions.6.question"),
      answer: t("questions.6.answer"),
    },
    {
      question: t("questions.7.question"),
      answer: t("questions.7.answer"),
    },
    {
      question: t("questions.8.question"),
      answer: t("questions.8.answer"),
    },
  ];

  return (
    <div className="w-[80%] bg-transparent">
      {QuestionList.map((question, index) => (
        <Accordion
          key={index}
          sx={{
            // borderRadius: "12px",
            marginBottom: "17px",
            padding: "4px",
            boxShadow:
              "rgba(17, 17, 26, 0.05) 0px 1px 0px, rgba(17, 17, 26, 0.1) 0px 0px 2px;",
            "&:before": { display: "none" },
            borderRadius: "10px",
            background: `${styles.bgColor}`,
            "&:hover": {
              background: `${styles.subTextColor}`, // Change to any hover color
            },
          }}
          onChange={() => handleChange(index)}
          
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={`panel${index}-content`}
            id={`panel${index}-header`}
            sx={{
              background: "transparent",
            }}
          >
            <Typography
              className={`${expanded.has(index) ? "text-main" : ""}`}
              component="span"
              sx={{
                fontWeight: "bold",
                fontSize: "16px", // 1.125rem = text-lg, 1rem = text-base
              }}
            >
              {question.question}
            </Typography>
          </AccordionSummary>
          <AccordionDetails className="text-sm font-semibold text-subDarker bg-transparent">
            {question.answer}
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
};

export default Question;
