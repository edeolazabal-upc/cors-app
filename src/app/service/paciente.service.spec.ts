import { TestBed } from '@angular/core/testing';
import { PacienteService } from './paciente.service';
import { provideHttpClient } from '@angular/common/http';

describe('PacienteService', () => {
  let service: PacienteService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PacienteService, provideHttpClient()]
    });
    service = TestBed.inject(PacienteService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('debería obtener una lista de pacientes desde la API real', (done) => {
    service.getPacientes().subscribe({
      next: pacientes => {
        expect(pacientes).toBeInstanceOf(Array);
        done();
      },
      error: error => {
        fail('Error al obtener pacientes: ' + error.message);
        done();
      }
    });
  });

  it('debería agregar un paciente a la API real', (done) => {
    const nuevoPaciente = {
      nombre: 'Roberto López',
      genero: 'Masculino',
      fechaNacimiento: '1985-08-15',
      diagnostico: 'Diabetes'
    };
    service.addPaciente(nuevoPaciente).subscribe({
      next: paciente => {
        expect(paciente.nombre).toBe('Roberto López');
        done();
      },
      error: error => {
        fail('Error al agregar paciente: ' + error.message);
        done();
      }
    });
  });

  it('debería actualizar un paciente en la API real', (done) => {
    const pacienteActualizado = {
      id: 1,
      nombre: 'Juan Pérez Modificado',
      genero: 'Masculino',
      fechaNacimiento: '1990-05-20',
      diagnostico: 'Hipertensión'
    };

    service.updatePaciente(pacienteActualizado).subscribe({
      next: paciente => {
        expect(paciente.nombre).toBe('Juan Pérez Modificado');
        done();
      },
      error: error => {
        fail('Error al actualizar paciente: ' + error.message);
        done();
      }
    });
  });

  it('debería eliminar un paciente de la API real', (done) => {
    service.deletePaciente(2).subscribe({
      next: response => {
        expect(response).toBeNull();
        done();
      },
      error: error => {
        fail('Error al eliminar paciente: ' + error.message);
        done();
      }
    });
  });

});

