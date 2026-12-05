/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MultiSelect, type MultiSelectOption } from './MultiSelect';

const OPTIONS: MultiSelectOption[] = [
  { value: 'reformer', label: 'Pilates Reformer', description: 'Entrenamiento con cama y resortes' },
  { value: 'cadillac', label: 'Pilates Cadillac', description: 'Trapecio y barra de empuje' },
  { value: 'mat', label: 'Pilates Mat', description: 'Trabajo en colchoneta y peso corporal' }
];

interface CustomInstructor {
  id: string;
  fullName: string;
  specialty: string;
}

describe('MultiSelect Component', () => {
  it('filtra opciones por label y description y renderiza la description de cada opción', () => {
    render(
      <MultiSelect
        label="Clases"
        items={OPTIONS}
        selectedValues={[]}
        onChange={() => {}}
      />
    );

    const combobox = screen.getByRole('combobox', { name: 'Clases' });
    fireEvent.focus(combobox);

    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(screen.getByText('Entrenamiento con cama y resortes')).toBeInTheDocument();
    expect(screen.getByText('Trapecio y barra de empuje')).toBeInTheDocument();

    fireEvent.change(combobox, { target: { value: 'colchoneta' } });
    const filteredOptions = screen.getAllByRole('option');
    expect(filteredOptions).toHaveLength(1);
    expect(filteredOptions[0]).toHaveTextContent('Pilates Mat');
    expect(filteredOptions[0]).toHaveTextContent('Trabajo en colchoneta y peso corporal');
  });

  it('selecciona y quita chips renderizados con Badge', () => {
    function ControlledMultiSelect() {
      const [selected, setSelected] = useState<string[]>([]);
      return (
        <MultiSelect
          label="Disciplinas"
          items={OPTIONS}
          selectedValues={selected}
          onChange={setSelected}
        />
      );
    }

    render(<ControlledMultiSelect />);

    const combobox = screen.getByRole('combobox', { name: 'Disciplinas' });
    fireEvent.focus(combobox);
    fireEvent.click(screen.getByRole('option', { name: /Pilates Reformer/i }));

    const removeBtn = screen.getByRole('button', { name: 'Quitar Pilates Reformer' });
    expect(removeBtn).toBeInTheDocument();
    // El chip se compone con Badge (<span> con inline-flex y border)
    const badgeChip = removeBtn.closest('span');
    expect(badgeChip).not.toBeNull();
    expect(badgeChip).toHaveClass('inline-flex', 'border');

    fireEvent.click(removeBtn);
    expect(screen.queryByRole('button', { name: 'Quitar Pilates Reformer' })).not.toBeInTheDocument();
  });

  it('soporta navegación y selección por teclado con ArrowDown, Enter, Escape y Backspace', async () => {
    const handleChange = vi.fn();
    const { rerender } = render(
      <MultiSelect
        label="Modalidades"
        items={OPTIONS}
        selectedValues={[]}
        onChange={handleChange}
      />
    );

    const combobox = screen.getByRole('combobox', { name: 'Modalidades' });

    // ArrowDown abre y resalta la primera opción
    fireEvent.keyDown(combobox, { key: 'ArrowDown' });
    expect(combobox).toHaveAttribute('aria-expanded', 'true');
    const firstOptionId = screen.getAllByRole('option')[0].id;
    expect(combobox).toHaveAttribute('aria-activedescendant', firstOptionId);

    // Segundo ArrowDown mueve a la segunda opción
    fireEvent.keyDown(combobox, { key: 'ArrowDown' });
    const secondOptionId = screen.getAllByRole('option')[1].id;
    expect(combobox).toHaveAttribute('aria-activedescendant', secondOptionId);

    // Enter selecciona la opción resaltada ('cadillac')
    fireEvent.keyDown(combobox, { key: 'Enter' });
    expect(handleChange).toHaveBeenCalledWith(['cadillac']);

    // Escape cierra el listbox
    fireEvent.keyDown(combobox, { key: 'Escape' });
    expect(combobox).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    // Backspace con input vacío elimina el último valor seleccionado
    rerender(
      <MultiSelect
        label="Modalidades"
        items={OPTIONS}
        selectedValues={['reformer', 'cadillac']}
        onChange={handleChange}
      />
    );

    fireEvent.keyDown(combobox, { key: 'Backspace' });
    expect(handleChange).toHaveBeenLastCalledWith(['reformer']);
  });

  it('muestra emptyText personalizado cuando la búsqueda no arroja coincidencias', () => {
    render(
      <MultiSelect
        label="Disciplinas"
        items={OPTIONS}
        selectedValues={[]}
        onChange={() => {}}
        emptyText="Sin disciplinas coincidentes"
      />
    );

    const combobox = screen.getByRole('combobox', { name: 'Disciplinas' });
    fireEvent.change(combobox, { target: { value: 'spinning' } });

    expect(screen.queryByRole('option')).not.toBeInTheDocument();
    expect(screen.getByText('Sin disciplinas coincidentes')).toBeInTheDocument();
  });

  it('soporta ítems tipados personalizados con getValue, getLabel y getDescription sin any', () => {
    const instructors: CustomInstructor[] = [
      { id: 'inst-1', fullName: 'Valentina Gómez', specialty: 'Rehabilitación' },
      { id: 'inst-2', fullName: 'Sofía Méndez', specialty: 'Embarazo y postparto' }
    ];
    const handleChange = vi.fn();

    render(
      <MultiSelect<CustomInstructor>
        label="Instructoras"
        items={instructors}
        selectedValues={['inst-1']}
        onChange={handleChange}
        getValue={(item) => item.id}
        getLabel={(item) => item.fullName}
        getDescription={(item) => item.specialty}
      />
    );

    expect(screen.getByRole('button', { name: 'Quitar Valentina Gómez' })).toBeInTheDocument();

    const combobox = screen.getByRole('combobox', { name: 'Instructoras' });
    fireEvent.focus(combobox);

    expect(screen.getByText('Embarazo y postparto')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('option', { name: /Sofía Méndez/i }));
    expect(handleChange).toHaveBeenCalledWith(['inst-1', 'inst-2']);
  });
});
