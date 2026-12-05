/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from './Table';

describe('Table Component', () => {
  it('compone los 8 subcomponentes correctamente y aplica scope="col" por defecto en TableHead', () => {
    render(
      <Table>
        <TableCaption>Listado de alumnos activos</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Alumno</TableHead>
            <TableHead>Plan</TableHead>
            <TableHead scope="row">Estado</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Sofía Pérez</TableCell>
            <TableCell>Mensual 8 clases</TableCell>
            <TableCell>Activo</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Total</TableCell>
            <TableCell>1</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    );

    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText('Listado de alumnos activos').tagName).toBe('CAPTION');

    const alumnoHead = screen.getByRole('columnheader', { name: 'Alumno' });
    const planHead = screen.getByRole('columnheader', { name: 'Plan' });
    const estadoHead = screen.getByRole('rowheader', { name: 'Estado' });

    expect(alumnoHead).toHaveAttribute('scope', 'col');
    expect(planHead).toHaveAttribute('scope', 'col');
    expect(estadoHead).toHaveAttribute('scope', 'row');

    expect(screen.getByText('Sofía Pérez')).toBeInTheDocument();
    expect(screen.getByText('Total')).toBeInTheDocument();
  });

  it('soporta forwardRef en Table y TableRow, y respeta data-state="selected"', () => {
    const tableRef = React.createRef<HTMLTableElement>();
    const rowRef = React.createRef<HTMLTableRowElement>();

    render(
      <Table ref={tableRef}>
        <TableBody>
          <TableRow ref={rowRef} data-state="selected" data-testid="selected-row">
            <TableCell>Fila seleccionada</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    expect(tableRef.current).toBeInstanceOf(HTMLTableElement);
    expect(rowRef.current).toBeInstanceOf(HTMLTableRowElement);

    const row = screen.getByTestId('selected-row');
    expect(row).toHaveAttribute('data-state', 'selected');
    expect(row).toHaveClass('data-[state=selected]:bg-accent/10');
  });
});
