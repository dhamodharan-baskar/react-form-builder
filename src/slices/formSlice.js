import { create } from 'zustand'

export const useFormStore = create((set) => ({
  formBuilder: {
    form: {
      name: '',
      fields: []
    }
  },
  setFormName: (name) =>
    set((state) => ({
      formBuilder: {
        ...state.formBuilder,
        form: {
          ...state.formBuilder.form,
          name
        }
      }
    })),
  addField: (field) =>
    set((state) => ({
      formBuilder: {
        ...state.formBuilder,
        form: {
          ...state.formBuilder.form,
          fields: [
            ...state.formBuilder.form.fields,
            { id: `field-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`, ...field }
          ]
        }
      }
    }))
}))
