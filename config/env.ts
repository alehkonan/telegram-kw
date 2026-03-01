type EnvVariable = "TG_BOT_TOKEN";

export function getEnv(envVariable: EnvVariable) {
	const value = process.env[envVariable];
	if (!value) throw new Error(`${envVariable} does not exist`);

	return value;
}
