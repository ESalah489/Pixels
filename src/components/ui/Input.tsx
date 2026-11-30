import type {
  InputHTMLAttributes,
  JSX,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "@/utils/cn";

export interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  readonly label: string;
  readonly id: string;
  readonly error?: string;
}

export function Input({
  label,
  id,
  error,
  className,
  ...props
}: FieldProps): JSX.Element {
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#1C1C1C] uppercase"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "h-12 w-full border border-[#1C1C1C] bg-[#F4F4F2] px-3.5 font-mono text-xs text-[#1C1C1C] placeholder:text-[#1C1C1C]/45 focus:border-terracotta focus:bg-[#FFFFFF] focus:outline-none",
          error && "border-[#E53E3E] bg-[#E53E3E]/5 focus:border-[#E53E3E]",
          className
        )}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1 font-mono text-[11px] font-bold text-[#E53E3E]"
        >
          <span>[!]</span>
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

export interface TextareaFieldProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  readonly label: string;
  readonly id: string;
  readonly error?: string;
}

export function Textarea({
  label,
  id,
  error,
  className,
  ...props
}: TextareaFieldProps): JSX.Element {
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#1C1C1C] uppercase"
      >
        {label}
      </label>
      <textarea
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "min-h-[116px] w-full resize-y border border-[#1C1C1C] bg-[#F4F4F2] p-3.5 font-mono text-xs text-[#1C1C1C] placeholder:text-[#1C1C1C]/45 focus:border-terracotta focus:bg-[#FFFFFF] focus:outline-none",
          error && "border-[#E53E3E] bg-[#E53E3E]/5 focus:border-[#E53E3E]",
          className
        )}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1 font-mono text-[11px] font-bold text-[#E53E3E]"
        >
          <span>[!]</span>
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

export interface SelectOptionItem {
  readonly value: string;
  readonly label: string;
}

export interface SelectFieldProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  readonly label: string;
  readonly id: string;
  readonly options: readonly SelectOptionItem[];
  readonly error?: string;
}

export function Select({
  label,
  id,
  options,
  error,
  className,
  ...props
}: SelectFieldProps): JSX.Element {
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#1C1C1C] uppercase"
      >
        {label}
      </label>
      <select
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "h-12 w-full border border-[#1C1C1C] bg-[#F4F4F2] px-3.5 font-mono text-xs text-[#1C1C1C] focus:border-terracotta focus:bg-[#FFFFFF] focus:outline-none",
          error && "border-[#E53E3E] bg-[#E53E3E]/5 focus:border-[#E53E3E]",
          className
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1 font-mono text-[11px] font-bold text-[#E53E3E]"
        >
          <span>[!]</span>
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}
