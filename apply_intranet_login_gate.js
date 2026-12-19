import fs from 'fs';

const files = [
    'c:/Users/BraulioAM/Downloads/landing vulca/Landing Page W Gestion Inmobiliaria - V2 Avanzada/intranet.html',
    'c:/Users/BraulioAM/Downloads/landing vulca/Landing Page W Gestion Inmobiliaria - V2 Avanzada/editor.html'
];

const loginOverlayHTML = `    <!-- ============================================== -->
    <!-- INTRANET LOGIN GATEWAY (INICIO DE SESIÓN)      -->
    <!-- ============================================== -->
    <div id="intranet-login-overlay" class="fixed inset-0 z-[100] bg-[#0c0e12]/95 backdrop-blur-2xl flex items-center justify-center p-4">
        <div class="bg-[#181a1d] border border-[#D4AF37]/40 rounded-3xl max-w-md w-full p-8 shadow-2xl relative overflow-hidden space-y-6">
            <!-- Glow backgrounds -->
            <div class="absolute -top-24 -left-24 w-60 h-60 bg-[#92003B]/20 rounded-full blur-3xl pointer-events-none"></div>
            <div class="absolute -bottom-24 -right-24 w-60 h-60 bg-[#D4AF37]/20 rounded-full blur-3xl pointer-events-none"></div>

            <div class="text-center space-y-2 relative z-10">
                <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#92003B] via-[#26292c] to-[#D4AF37] flex items-center justify-center font-heading font-black text-white text-2xl shadow-xl mx-auto border border-white/20">
                    W
                </div>
                <h2 class="font-heading font-extrabold text-xl text-white tracking-wide">
                    INTRANET <span class="text-[#D4AF37]">W GESTIÓN</span>
                </h2>
                <p class="text-xs text-[#a4afb7]">
                    Acceso al Módulo de Edición Visual & Administración Web
                </p>
            </div>

            <!-- Login Form -->
            <form id="intranet-login-form" onsubmit="handleIntranetLogin(event)" class="space-y-4 relative z-10">
                <div class="space-y-1.5">
                    <label class="block text-[#a4afb7] text-[11px] font-semibold">Usuario o Correo:</label>
                    <div class="relative">
                        <i class="fa-solid fa-user absolute left-3.5 top-1/2 -translate-y-1/2 text-[#717b82] text-xs"></i>
                        <input type="text" id="login-username" required placeholder="admin o cliente" class="w-full bg-[#121417] border border-[#393d41] focus:border-[#D4AF37] rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-[#717b82] focus:outline-none transition-colors">
                    </div>
                </div>

                <div class="space-y-1.5">
                    <label class="block text-[#a4afb7] text-[11px] font-semibold">Contraseña:</label>
                    <div class="relative">
                        <i class="fa-solid fa-lock absolute left-3.5 top-1/2 -translate-y-1/2 text-[#717b82] text-xs"></i>
                        <input type="password" id="login-password" required placeholder="••••••••" class="w-full bg-[#121417] border border-[#393d41] focus:border-[#D4AF37] rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-[#717b82] focus:outline-none transition-colors">
                    </div>
                </div>

                <div id="login-error-msg" class="hidden text-red-400 text-[11px] bg-red-950/40 border border-red-800/50 p-2.5 rounded-lg flex items-center gap-2">
                    <i class="fa-solid fa-circle-exclamation"></i>
                    <span>Usuario o contraseña incorrectos.</span>
                </div>

                <button type="submit" id="btn-login-submit" class="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#f1cf6b] to-[#D4AF37] hover:from-[#c5a030] hover:to-[#c5a030] text-black font-heading font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-950/40 transition-all cursor-pointer">
                    INGRESAR AL EDITOR
                </button>
            </form>

            <div class="text-center pt-2 border-t border-[#393d41]/60 text-[10px] text-[#717b82] flex items-center justify-between">
                <span>W Gestión Inmobiliaria © 2026</span>
                <a href="./index.html" class="text-[#D4AF37] hover:underline flex items-center gap-1">
                    <span>Volver a la Web</span> &rarr;
                </a>
            </div>
        </div>
    </div>
`;

const logoutButtonHTML = `
                    <div class="h-px bg-[#393d41] my-1"></div>
                    <button onclick="logoutIntranet(); toggleMoreToolsMenu();" class="w-full px-3 py-2 text-left hover:bg-red-950/40 text-red-400 flex items-center gap-2.5 font-semibold">
                        <i class="fa-solid fa-right-from-bracket text-red-400 w-4"></i>
                        <span>Cerrar Sesión Intranet</span>
                    </button>
`;

const authJsLogic = `
        // ==============================================
        // INTRANET AUTHENTICATION & LOGIN GATEWAY
        // ==============================================
        function checkIntranetAuth() {
            const isAuth = sessionStorage.getItem('w_intranet_auth');
            const overlay = document.getElementById('intranet-login-overlay');
            if (isAuth === 'true') {
                if (overlay) overlay.classList.add('hidden');
            } else {
                if (overlay) overlay.classList.remove('hidden');
            }
        }

        function handleIntranetLogin(e) {
            e.preventDefault();
            const user = document.getElementById('login-username').value.trim().toLowerCase();
            const pass = document.getElementById('login-password').value.trim();
            const errorMsg = document.getElementById('login-error-msg');

            const validUsers = ['admin', 'cliente', 'wgestion', 'automatizable@gmail.com'];
            const validPasswords = ['wgestion2026', 'admin2026', 'admin'];

            if (validUsers.includes(user) && validPasswords.includes(pass)) {
                sessionStorage.setItem('w_intranet_auth', 'true');
                sessionStorage.setItem('w_intranet_user', user);

                if (user === 'admin' || pass === 'admin2026') {
                    isProUnlocked = true;
                    currentEditDepth = 3;
                }

                document.getElementById('intranet-login-overlay').classList.add('hidden');
                showToast("Acceso Concedido", \`Bienvenido \${user} a la Intranet de W Gestión.\`);
                applyEditDepthUI();
            } else {
                if (errorMsg) errorMsg.classList.remove('hidden');
                document.getElementById('login-password').value = '';
            }
        }

        function logoutIntranet() {
            sessionStorage.removeItem('w_intranet_auth');
            sessionStorage.removeItem('w_intranet_user');
            window.location.reload();
        }
`;

for (const file of files) {
    let content = fs.readFileSync(file, 'utf8');

    // 1. Insert overlay if not present
    if (!content.includes('id="intranet-login-overlay"')) {
        content = content.replace('<body class="flex flex-col h-screen w-screen overflow-hidden text-xs">', '<body class="flex flex-col h-screen w-screen overflow-hidden text-xs">\n' + loginOverlayHTML);
    }

    // 2. Insert logout button in dropdown menu if not present
    if (!content.includes('logoutIntranet()')) {
        content = content.replace('<span id="label-menu-promode">Desbloquear Modo Pro</span>\n                </button>', '<span id="label-menu-promode">Desbloquear Modo Pro</span>\n                </button>' + logoutButtonHTML);
    }

    // 3. Insert JS logic
    if (!content.includes('function checkIntranetAuth()')) {
        content = content.replace(
            "window.addEventListener('DOMContentLoaded', checkAutosaveOnLoad);",
            authJsLogic + "\n        window.addEventListener('DOMContentLoaded', () => {\n            checkAutosaveOnLoad();\n            checkIntranetAuth();\n        });"
        );
    }

    fs.writeFileSync(file, content, 'utf8');
    console.log('Successfully installed Intranet Login Gate in:', file);
}
