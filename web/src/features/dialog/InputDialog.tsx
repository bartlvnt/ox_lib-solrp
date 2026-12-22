// SolRP: ox_lib's input dialog as the "Párbeszédablak" (design/mockups/menuk.html). The fields
// keep ox_lib's Mantine components, restyled in the theme (solrp/fields.ts); the form logic
// and the NUI messages are unchanged.
import { Modal } from "@mantine/core";
import React from "react";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import { useLocales } from "../../providers/LocaleProvider";
import { fetchNui } from "../../utils/fetchNui";
import type { InputProps } from "../../typings";
import { OptionValue } from "../../typings";
import InputField from "./components/fields/input";
import CheckboxField from "./components/fields/checkbox";
import SelectField from "./components/fields/select";
import NumberField from "./components/fields/number";
import SliderField from "./components/fields/slider";
import { useFieldArray, useForm } from "react-hook-form";
import ColorField from "./components/fields/color";
import DateField from "./components/fields/date";
import TextareaField from "./components/fields/textarea";
import TimeField from "./components/fields/time";
import dayjs from "dayjs";
import { CardTitle } from "../../solrp/Title";
import { modalStyles, modalWidth } from "../../solrp/modal";
import { play } from "../../solrp/sounds";
import s from "./dialog.module.css";

export type FormValues = {
  test: {
    value: any;
  }[];
};

const InputDialog: React.FC = () => {
  const [fields, setFields] = React.useState<InputProps>({
    heading: "",
    rows: [{ type: "input", label: "" }],
  });
  const [visible, setVisible] = React.useState(false);
  const { locale } = useLocales();
  const closeTimeout = React.useRef<number | null>(null);

  const form = useForm<{ test: { value: any }[] }>({});
  const fieldForm = useFieldArray({
    control: form.control,
    name: "test",
  });

  useNuiEvent<InputProps>("openDialog", (data) => {
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current);
      closeTimeout.current = null;
    }
    form.reset();
    fieldForm.remove();

    setFields(data);
    setVisible(true);
    play("ui_open");
    data.rows.forEach((row, index) => {
      fieldForm.insert(
        index,
        {
          value:
            row.type !== "checkbox"
              ? row.type === "date" || row.type === "date-range" || row.type === "time"
                ? // Set date to current one if default is set to true
                  row.default === true
                  ? new Date().getTime()
                  : Array.isArray(row.default)
                    ? row.default.map((date) => new Date(date).getTime())
                    : row.default && new Date(row.default).getTime()
                : row.default
              : row.checked,
        } || { value: null },
      );
      // Backwards compat with new Select data type
      if (row.type === "select" || row.type === "multi-select") {
        row.options = row.options.map((option) =>
          !option.label ? { ...option, label: option.value } : option,
        ) as Array<OptionValue>;
      }
    });
  });

  useNuiEvent("closeInputDialog", () => handleClose(true));

  const handleClose = (dontPost?: boolean) => {
    if (!dontPost) play("ui_close");
    setVisible(false);
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current);
    }
    closeTimeout.current = window.setTimeout(() => {
      form.reset();
      fieldForm.remove();
      closeTimeout.current = null;
      if (!dontPost) {
        fetchNui("inputData");
      }
    }, 200);
  };

  const onSubmit = form.handleSubmit((data) => {
    play("ui_click");
    setVisible(false);
    const values: any[] = [];
    for (let i = 0; i < fields.rows.length; i++) {
      const row = fields.rows[i];

      if ((row.type === "date" || row.type === "date-range") && row.returnString) {
        if (!data.test[i]) continue;
        const format = row.format || "DD/MM/YYYY";
        const toString = (date: number | null) => (date ? dayjs(date).format(format) : null);
        const value = data.test[i].value;
        data.test[i].value = Array.isArray(value) ? value.map(toString) : toString(value);
      }
    }
    Object.values(data.test).forEach((obj: { value: any }) => values.push(obj.value));
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current);
    }
    closeTimeout.current = window.setTimeout(() => {
      form.reset();
      fieldForm.remove();
      closeTimeout.current = null;
      fetchNui("inputData", values);
    }, 200);
  });

  return (
    <>
      <Modal
        opened={visible}
        onClose={handleClose}
        centered
        closeOnEscape={fields.options?.allowCancel !== false}
        closeOnClickOutside={false}
        size={modalWidth(fields.options?.size ?? "sm")}
        withCloseButton={false}
        transition="fade"
        exitTransitionDuration={150}
        styles={modalStyles}
      >
        <CardTitle text={fields.heading} className={s.title} />
        <form onSubmit={onSubmit}>
          <div className={s.fields}>
            {fieldForm.fields.map((item, index) => {
              const row = fields.rows[index];
              return (
                <React.Fragment key={item.id}>
                  {row.type === "input" && (
                    <InputField
                      register={form.register(`test.${index}.value`, { required: row.required })}
                      row={row}
                      index={index}
                    />
                  )}
                  {row.type === "checkbox" && (
                    <CheckboxField
                      register={form.register(`test.${index}.value`, { required: row.required })}
                      row={row}
                      index={index}
                    />
                  )}
                  {(row.type === "select" || row.type === "multi-select") && (
                    <SelectField row={row} index={index} control={form.control} />
                  )}
                  {row.type === "number" && <NumberField control={form.control} row={row} index={index} />}
                  {row.type === "slider" && <SliderField control={form.control} row={row} index={index} />}
                  {row.type === "color" && <ColorField control={form.control} row={row} index={index} />}
                  {row.type === "time" && <TimeField control={form.control} row={row} index={index} />}
                  {row.type === "date" || row.type === "date-range" ? (
                    <DateField control={form.control} row={row} index={index} />
                  ) : null}
                  {row.type === "textarea" && (
                    <TextareaField
                      register={form.register(`test.${index}.value`, { required: row.required })}
                      row={row}
                      index={index}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
          <div className={s.buttons}>
            <button
              type="button"
              className={`${s.button} ${s.ghost}`}
              onClick={() => handleClose()}
              disabled={fields.options?.allowCancel === false}
            >
              {locale.ui.cancel}
            </button>
            <button type="submit" className={`${s.button} ${s.primary}`}>
              {locale.ui.confirm}
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default InputDialog;
