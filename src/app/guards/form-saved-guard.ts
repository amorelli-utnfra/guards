import { CanDeactivateFn } from '@angular/router';
import { FormValidable } from '../models/formValidable';

export const formSavedGuard: CanDeactivateFn<FormValidable> = (component, currentRoute, currentState, nextState) => {
  if(component.isSaved()) {
    return true;
  }
  return confirm('El formulario tiene datos no guardados. ¿Desea salir de todos modos?');
};
