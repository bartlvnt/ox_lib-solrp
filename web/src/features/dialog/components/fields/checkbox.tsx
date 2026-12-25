import { Checkbox } from "@mantine/core";
import { ICheckbox } from "../../../../typings/dialog";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { Bad, useField } from "../label";
import s from "../../form.module.css";

interface Props {
  row: ICheckbox;
  index: number;
  register: UseFormRegisterReturn;
  error?: FieldError;
}

const CheckboxField: React.FC<Props> = (props) => {
  const { lebego, error } = useField(props.row, props.error);
  if (lebego)
    return (
      <>
        <label className={s.yes}>
          <span>{props.row.label}</span>
          <input type="checkbox" role="switch" {...props.register} defaultChecked={props.row.checked} disabled={props.row.disabled} />
          <i />
        </label>
        <Bad text={error} />
      </>
    );
  return (
    <Checkbox
      {...props.register}
      sx={{ display: "flex" }}
      required={props.row.required}
      label={props.row.label}
      defaultChecked={props.row.checked}
      disabled={props.row.disabled}
    />
  );
};

export default CheckboxField;
