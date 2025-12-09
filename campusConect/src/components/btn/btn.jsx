import React, { useMemo } from 'react';
import styles from './btn.module.css';

const GeneralBtn = ({ title }) => {

    const color = useMemo(() => {
        if (title === "Crear") return "#FFE797";
        if (title === "Editar") return "#84994F";
        return "#A72703";
    }, [title]);

    useMemo(() => {
        if (title === "Editar") console.log("Quin");
        if (title === "Crear") console.log("Andrea");
    }, [title]);

    return (
        <button
            className={styles.btn}
            style={{ "--btn-color": color }}
        >
            {title}
        </button>
    );
};

export default GeneralBtn;
