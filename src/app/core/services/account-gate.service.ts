import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { AuthService } from './auth.service';

/** Rota da tela de login/cadastro. */
export const AUTH_ROUTE = '/auth';

/**
 * Porteiro das acoes que exigem conta (curtir, playlists, biblioteca).
 * Ouvir musica e livre; quando o visitante tenta salvar algo, nenhuma chamada
 * a API e feita e o pop-up de login (LoginRequiredPopupComponent, no mesmo
 * estilo dos pop-ups de playlists) explica que a acao precisa de conta,
 * oferecendo ir para /auth e voltar depois para a tela atual.
 */
@Injectable()
export class AccountGateService {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  /** Acao que pediu login (ex.: "Curtir músicas"); null = pop-up fechado. */
  private readonly promptSubject = new BehaviorSubject<string | null>(null);

  readonly prompt$: Observable<string | null> = this.promptSubject.asObservable();

  /**
   * True quando ha sessao; senao abre o pop-up de login e devolve false.
   * @param action descricao da acao, ex.: "Curtir músicas".
   */
  requireAccount(action = 'Essa ação'): boolean {
    if (this.authService.currentSession) {
      return true;
    }

    this.promptSubject.next(action);
    return false;
  }

  /** Botao "Entrar" do pop-up: fecha e vai para o login. */
  confirmLogin(): void {
    this.promptSubject.next(null);
    this.goToLogin().catch(() => undefined);
  }

  /** Botao "Agora não", clique fora ou Esc: so fecha o pop-up. */
  dismissPrompt(): void {
    this.promptSubject.next(null);
  }

  /** Vai para o login guardando a rota atual para voltar depois. */
  goToLogin(returnUrl = this.router.url): Promise<boolean> {
    const isAuthPage = returnUrl.startsWith(AUTH_ROUTE) || returnUrl.startsWith('/login');
    const queryParams = returnUrl && !isAuthPage ? { returnUrl } : {};
    return this.router.navigate([AUTH_ROUTE], { queryParams });
  }
}
