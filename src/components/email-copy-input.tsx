'use client';

import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from './ui/input-group';
import { EMAIL_ADDRESS } from '@/constants/basic';
import { Icon } from './ui/icon';
import { Check, Copy, Mail } from 'lucide-react';

function EmailCopyInput({ className }: { className?: string }) {
    const [copy, isCopied] = useCopyToClipboard();
    return (
        <InputGroup className={className}>
            <InputGroupInput tabIndex={-1} value={EMAIL_ADDRESS} readOnly />
            <InputGroupAddon>
                <Icon node={Mail} className="text-brand" />
            </InputGroupAddon>
            <InputGroupAddon align={'inline-end'}>
                <InputGroupButton onClick={() => copy(EMAIL_ADDRESS)}>
                    <Icon node={isCopied ? Check : Copy} />
                </InputGroupButton>
            </InputGroupAddon>
        </InputGroup>
    );
}

export { EmailCopyInput };
