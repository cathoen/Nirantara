import { useState } from 'react';
import { Checkbox } from 'primereact/checkbox';

const CheckboxInput = ({
    id = '',
    label = '',
    onChange,
    className = '',
    ...props
}) => {
    const [checked, setChecked] = useState(false);

    const handleChange = (e) => {
        setChecked(e.checked);
        onChange && onChange(e.checked);
    };

    return (
        <div className={`flex gap-1 items-center ${className}`}>
            <Checkbox
                inputId={id}
                checked={checked}
                onChange={handleChange}
                {...props}
            />
            {label && (
                <label htmlFor={id} className="!text-xs sm:!text-sm !text-light text-gray-700 cursor-pointer">
                    {label}
                </label>
            )}
        </div>
    );
};

export default CheckboxInput;
