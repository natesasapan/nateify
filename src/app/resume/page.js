import Header from '@/app/components/Header.js';
import Footer from '@/app/components/Footer.js';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function Resume() {
    return (
        <div>
            <Header/>
            <main className="flex flex-row bg-black p-2 gap-2 h-[calc(100vh-140px)]">
                <h1>Work In Progress</h1>    
            </main>
            <Footer/>
        </div>
    );
}  