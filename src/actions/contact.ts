import { nullToEmptyString } from "@utils/index";
import { defineAction } from "astro:actions";
import { z } from "astro:schema";

export const contact = {
	sendEmail: defineAction({
		accept: "form",
		input: z.object({
			name: z.preprocess(nullToEmptyString, z.string().min(1, { message: "El Nombre no puede estar vacio." })),
			email: z.preprocess(nullToEmptyString, z.string().min(1, { message: "El Email no puede estar vacio." }).email({ message: "Email no valido" })),
			subject: z.preprocess(nullToEmptyString, z.string().min(1, { message: "El Asunto no puede estar vacio." })),
			message: z.preprocess(nullToEmptyString, z.string().min(30, { message: "El Mensaje no puede estar vacio o es muy corto (minimo 30 caracteres)" })),
		}),
		handler: async (input) => {
			const { name, email, subject, message } = input;
			const url = `${import.meta.env.HOME_URL}/wp-json/contact-form-7/v1/contact-forms/213/feedback`;
			const formData = new FormData();

			formData.append("your-name", name);
			formData.append("your-email", email);
			formData.append("your-subject", subject);
			formData.append("your-message", message);
			formData.append("_wpcf7_unit_tag", "wpcf7-123");

			return fetch(url, {
				method: "POST",
				body: formData,
			})
				.then(async (response) => {
					const json = await response.json();

					return {
						error: !response.ok || json.status !== "mail_sent",
						message: json.message ?? "No se pudo enviar el mensaje.",
					};
				})
				.catch((error) => {
					console.error("Error en la petición:", error);

					return {
						error: true,
						message: "No se pudo enviar el mensaje.",
					};
				});
		},
	}),
};
