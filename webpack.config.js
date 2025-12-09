const path = require("path");
const TerserPlugin = require("terser-webpack-plugin");
const nodeExternals = require("webpack-node-externals");

module.exports = (env, argv) => {
    const isProduction = argv.mode === "production";

    return {
        // Целевая среда - Node.js
        target: "node",

        // Точка входа
        entry: "./src/index.ts",

        // Выходной файл
        output: {
            path: path.resolve(__dirname, "dist"),
            filename: "bundle.min.js",
            clean: true,
        },

        // Исключаем node_modules из бандла
        externals: [nodeExternals()],

        // Разрешения файлов
        resolve: {
            extensions: [".ts", ".js", ".json"],
        },

        // Модули и правила обработки
        module: {
            rules: [
                {
                    test: /\.ts$/,
                    use: "ts-loader",
                    exclude: /node_modules/,
                },
            ],
        },

        // Настройки для TypeScript
        stats: {
            errorDetails: true,
        },

        // Оптимизации для production
        optimization: {
            minimize: isProduction,
            minimizer: [
                new TerserPlugin({
                    terserOptions: {
                        // Настройки минификации и обфускации
                        compress: {
                            drop_console: true, // Удалить console.log
                            drop_debugger: true, // Удалить debugger
                            pure_funcs: ["console.info", "console.debug"], // Удалить указанные функции
                        },
                        mangle: {
                            toplevel: true, // Обфусцировать имена переменных верхнего уровня
                        },
                        keep_classnames: false, // Не сохранять имена классов
                        keep_fnames: false, // Не сохранять имена функций
                    },
                }),
            ],
        },
    };
};
