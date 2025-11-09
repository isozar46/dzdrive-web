"use client";
import Image from "next/image";
import { useState } from "react";

interface ButtonOptions {
  content: string;
  className?: string;
  bgColor?: string;
  textColor?: string;
  icon?: string;
  iconHover?: string;
  py?: string;
  rounded?: string;
  iconStyle?: string;
  textSize?: string;
}

const Button: React.FC<ButtonOptions> = ({
  content,
  className = "",
  py,
  bgColor = "bg-main",
  rounded,
  textColor ="text-bg-card",
  icon,
  iconStyle,
  iconHover,
  
  textSize = "text-sm",
}) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <button
      className={`${py} ${className} ${bgColor} ${rounded} ${textColor} ${textSize}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span> {content}</span>
      {icon && iconHover && (
        <span className={`${iconStyle}`}>
          <Image
            src={isHovered && iconHover ? iconHover : icon}
            alt={"icon"}
            width={22}
            height={22}
            className="group-hover:hidden"
          />
        </span>
      )}
    </button>
  );
};

export default Button;
