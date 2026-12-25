import { IColorInput } from "../../../../typings/dialog";
import { Control, useController } from "react-hook-form";
import { FormValues } from "../../InputDialog";
import { ColorInput } from "@mantine/core";
import { useField } from "../label";
import LibIcon from "../../../../components/LibIcon";

interface Props {
  row: IColorInput;
  index: number;
  control: Control<FormValues>;
}

const ColorField: React.FC<Props> = (props) => {
  const controller = useController({
    name: `test.${props.index}.value`,
    control: props.control,
    defaultValue: props.row.default,
    rules: { required: props.row.required },
  });
  const { lebego, label, error } = useField(props.row, controller.fieldState.error);

  return (
    <ColorInput
      withEyeDropper={false}
      value={controller.field.value}
      name={controller.field.name}
      ref={controller.field.ref}
      onBlur={controller.field.onBlur}
      onChange={controller.field.onChange}
      label={label}
      error={error}
      withinPortal={lebego}
      description={props.row.description}
      disabled={props.row.disabled}
      defaultValue={props.row.default}
      format={props.row.format}
      withAsterisk={!lebego && props.row.required}
      icon={!lebego && props.row.icon && <LibIcon icon={props.row.icon} fixedWidth />}
    />
  );
};

export default ColorField;
