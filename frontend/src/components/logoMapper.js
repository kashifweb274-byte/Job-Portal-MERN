import { Building2, Code, Database, Globe } from 'lucide-react';

export const getCompanyLogo = (companyName) => {
    const name = companyName.toLowerCase();
    
    if (name.includes('google')) return <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-10 h-10" />;
    if (name.includes('amazon')) return <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" className="w-10 h-10" />;
    if (name.includes('microsoft')) return <img src="https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg" alt="Microsoft" className="w-10 h-10" />;
    
    // Agar koi match na ho, toh default icon
    return <Building2 size={28} className="text-indigo-600" />;
};