import { Textarea } from "@mantine/core";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { useField } from "../label";
import { ITextarea } from "../../../../typings/dialog";
import React from "react";
import LibIcon from "../../../../components/LibIcon";

interface Props {
  register: UseFormRegisterReturn;
  row: ITextarea;
  index: number;
  error?: FieldError;
}

const TextareaField: React.FC<Props> = (props) => {
  const [written, setWritten] = React.useState(props.row.default?.length ?? 0);
  const { lebego, label, error } = useField(props.row, props.error, props.row.maxLength ? [written, props.row.maxLength] : undefined);
  return (
    <Textarea
      {...props.register}
      defaultValue={props.row.default}
      label={label}
      error={error}
      onInput={(e) => setWritten(e.currentTarget.value.length)}
      description={props.row.description}
      icon={!lebego && props.row.icon && <LibIcon icon={props.row.icon} fixedWidth />}
      placeholder={props.row.placeholder}
      disabled={props.row.disabled}
      withAsterisk={!lebego && props.row.required}
      autosize={props.row.autosize}
      minRows={props.row.min ?? (lebego ? 3 : undefined)}
      maxRows={props.row.max}
      minLength={props.row.minLength}
      maxLength={props.row.maxLength}
    />
  );
};

export default TextareaField;
