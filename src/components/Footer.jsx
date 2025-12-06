import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-100 dark:bg-gray-900/50">
            <div className="container mx-auto px-4 md:px-6 max-w-6xl py-8">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="text-center sm:text-left">
                        <p className="text-sm text-gray-600 dark:text-gray-400">© 2024 Md. Iftakar Ahmed. All Rights Reserved.</p>
                        <p className="text-sm text-gray-500 dark:text-gray-500 mt-1 italic">“Coding the future, one line at a time.”</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <a className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors" data-alt="GitHub profile" href="#">
                            <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.165 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.378.203 2.398.1 2.651.64.7 1.03 1.595 1.03 2.688 0 3.848-2.338 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0022 12c0-5.523-4.477-10-10-10z" fillRule="evenodd"></path></svg>
                        </a>
                        <a className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors" data-alt="LinkedIn profile" href="#">
                            <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M12.315 2c-5.22 0-9.42 4.2-9.42 9.42s4.2 9.42 9.42 9.42 9.42-4.2 9.42-9.42S17.535 2 12.315 2zM8.55 16.635v-5.28h-1.83V9.24h1.83v-1.9c0-1.25.532-3.33 3.33-3.33l2.25.015v2.1h-1.5c-.375 0-.9.15-.9.9v2.1h2.4l-.3 2.115h-2.1v5.28h-3.15z" fillRule="evenodd"></path></svg>
                        </a>
                        <a className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors" data-alt="Twitter profile" href="#">
                            <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
