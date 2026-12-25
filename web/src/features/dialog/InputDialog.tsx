// SolRP: ox_lib's input dialog as the "Párbeszédablak" (design/mockups/menuk.html). The fields
// keep ox_lib's Mantine components, restyled in the theme (solrp/fields.ts); the form logic
// and the NUI messages are unchanged. In the Játékmenü look it is no window: Form.tsx.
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
import { FieldError, useFieldArray, useForm } from "react-hook-form";
import ColorField from "./components/fields/color";
import DateField from "./components/fields/date";
import TextareaField from "./components/fields/textarea";
import TimeField from "./components/fields/time";
import dayjs from "dayjs";
import { CardTitle } from "../../solrp/Title";
import { modalStyles, modalWidth } from "../../solrp/modal";
import { AnimatePresence, motion } from "framer-motion";
import { play } from "../../solrp/sounds";
import { useStyle } from "../../solrp/useStyle";
import { Form, Half, halves } from "./Form";
import s from "./dialog.module.css";

export type FormValues = {
  test: {
    value: any;
  }[];
};

const Plain: React.FC<{ half?: boolean; children: React.ReactNode }> = ({ children }) => <>{children}</>;

const InputDialog: React.FC = () => {
  const [fields, setFields] = React.useState<InputProps>({
    heading: "",
    rows: [{ type: "input", label: "" }],
  });
  const [visible, setVisible] = React.useState(false);
  const [asked, setAsked] = React.useState(0); // another form starts anew
  const lebego = useStyle() === "lebego";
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
    setAsked((n) => n + 1);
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
        // On the paper the last one would scroll into sight; Form.tsx puts the cursor into the first.
        { shouldFocus: !lebego },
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

  // In the window of the SolRP look the browser itself looks at the length; the paper has its own words for it (Form.tsx noValidate).
  const lengths = (min?: number, max?: number) => (!lebego ? {} : {
    minLength: min ? { value: min, message: `Legalább ${min} betű kell.` } : undefined,
    maxLength: max ? { value: max, message: `Legfeljebb ${max} betű lehet.` } : undefined,
  });
  // The same fields in both looks; on the paper two short ones may stand beside each other.
  const Field = lebego ? Half : Plain;
  const wrong = form.formState.errors.test as unknown as { value?: FieldError }[] | undefined;
  const half = halves(fields.rows);
  const rows = fieldForm.fields.map((item, index) => {
    const row = fields.rows[index];
    if (!row) return null; // the ones of the form before, for a moment
    return (
      <Field key={item.id} half={half[index]}>
        {row.type === "input" && (
          <InputField
            register={form.register(`test.${index}.value`, { required: row.required, ...lengths(row.min, row.max) })}
            error={wrong?.[index]?.value}
            row={row}
            index={index}
          />
        )}
        {row.type === "checkbox" && (
          <CheckboxField
            register={form.register(`test.${index}.value`, { required: row.required })}
            error={wrong?.[index]?.value}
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
            register={form.register(`test.${index}.value`, { required: row.required, ...lengths(row.minLength, row.maxLength) })}
            error={wrong?.[index]?.value}
            row={row}
            index={index}
          />
        )}
      </Field>
    );
  });

  if (lebego)
    return (
      <AnimatePresence>
        {visible && (
          <motion.div key={asked} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.2 } }} exit={{ opacity: 0, transition: { duration: 0.13 } }}>
            <Form data={fields} onSend={onSubmit} onCancel={() => handleClose()}>{rows}</Form>
          </motion.div>
        )}
      </AnimatePresence>
    );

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
            {rows}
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
