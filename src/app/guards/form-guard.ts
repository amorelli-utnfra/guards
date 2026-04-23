import { CanDeactivateFn } from '@angular/router';
import { FormularioIngreso } from '../paginas/formulario-ingreso/formulario-ingreso';

export const formGuard: CanDeactivateFn<FormularioIngreso> = (component, currentRoute, currentState, nextState) => {

  if(component.isValid()) {
    return true;
  }
   return confirm('El formulario no está completo. ¿Desea salir de todos modos?');

};
