import { Component, HostListener, inject } from '@angular/core';
import { AccountGateService } from '../../../core/services/account-gate.service';

/**
 * Pop-up "Faça login para continuar", exibido quando um visitante tenta uma
 * acao que exige conta. Mesmo estilo dos pop-ups proprios das playlists
 * (vidro-fosco verde, borda branca com brilho e dois botoes lado a lado).
 * Fica na raiz do app e e controlado pelo AccountGateService.
 */
@Component({
  selector: 'app-login-required-popup',
  templateUrl: './login-required-popup.component.html',
  styleUrls: ['./login-required-popup.component.scss'],
  standalone: false
})
export class LoginRequiredPopupComponent {
  private readonly accountGate = inject(AccountGateService);

  readonly prompt$ = this.accountGate.prompt$;

  confirm(): void {
    this.accountGate.confirmLogin();
  }

  dismiss(): void {
    this.accountGate.dismissPrompt();
  }

  /** Esc fecha o pop-up, como clicar fora dele. */
  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.accountGate.dismissPrompt();
  }
}
