import { createStyles, PasswordInput, TextInput } from "@mantine/core";
import React from "react";
import { IInput } from "../../../../typings/dialog";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { useField } from "../label";
import LibIcon from "../../../../components/LibIcon";

interface Props {
  register: UseFormRegisterReturn;
  row: IInput;
  index: number;
  error?: FieldError;
}

const useStyles = createStyles((theme) => ({
  eyeIcon: {
    color: theme.colors.dark[2],
  },
}));

const InputField: React.FC<Props> = (props) => {
  const { classes } = useStyles();
  const [written, setWritten] = React.useState(props.row.default?.length ?? 0);
  const { lebego, label, error } = useField(props.row, props.error, props.row.max && !props.row.password ? [written, props.row.max] : undefined);

  return (
    <>
      {!props.row.password ? (
        <TextInput
          {...props.register}
          defaultValue={props.row.default}
          label={label}
          error={error}
          onInput={(e) => setWritten(e.currentTarget.value.length)}
          description={props.row.description}
          icon={!lebego && props.row.icon && <LibIcon icon={props.row.icon} fixedWidth />}
          placeholder={props.row.placeholder}
          minLength={props.row.min}
          maxLength={props.row.max}
          disabled={props.row.disabled}
          withAsterisk={!lebego && props.row.required}
        />
      ) : (
        <PasswordInput
          {...props.register}
          defaultValue={props.row.default}
          label={label}
          error={error}
          onInput={(e) => setWritten(e.currentTarget.value.length)}
          description={props.row.description}
          icon={!lebego && props.row.icon && <LibIcon icon={props.row.icon} fixedWidth />}
          placeholder={props.row.placeholder}
          minLength={props.row.min}
          maxLength={props.row.max}
          disabled={props.row.disabled}
          withAsterisk={!lebego && props.row.required}
          visibilityToggleIcon={({ reveal, size }) => (
            <LibIcon
              icon={reveal ? "eye-slash" : "eye"}
              fontSize={size}
              cursor="pointer"
              className={classes.eyeIcon}
              fixedWidth
            />
          )}
        />
      )}
    </>
  );
};

export default InputField;
